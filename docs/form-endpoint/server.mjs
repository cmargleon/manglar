// Receptor del formulario de diagnóstico de agenciamanglar.mx.
// Node 22, sin dependencias. Escucha solo en 127.0.0.1; nginx le pasa POST /api/diagnostico.
// Guarda cada solicitud en un archivo JSONL y envía un aviso por correo con msmtp.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const PORT = Number(process.env.PORT || 8030);
const DATA_FILE = process.env.DATA_FILE || '/var/lib/manglar-leads/solicitudes.jsonl';
const MSMTP_CONFIG = process.env.MSMTP_CONFIG || '/etc/manglar-leads/msmtprc';
const SMTP_PASSWORD_FILE = process.env.SMTP_PASSWORD_FILE || '/etc/manglar-leads/smtp-password';
const MAIL_TO = process.env.MAIL_TO || 'contacto@agenciamanglar.mx';
const MAIL_FROM = process.env.MAIL_FROM || 'contacto@agenciamanglar.mx';
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://agenciamanglar.mx').split(',').map((s) => s.trim());
const RATE_LIMIT = Number(process.env.RATE_LIMIT || 5); // envíos por IP por hora
const MAX_BODY = 8 * 1024;

const INTERESTS = {
  live: 'TikTok LIVE',
  catalogo: 'Catálogo en marketplaces',
  ambos: 'TikTok LIVE y catálogo en marketplaces',
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const hits = new Map(); // ip -> [timestamps]

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of hits) if (!list.some((t) => now - t < 3600_000)) hits.delete(ip);
}, 600_000).unref();

const clean = (value, max) => (typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max) : '');
const oneLine = (value) => value.replace(/[\r\n]+/g, ' ');

function isValidContact(value) {
  if (value.includes('@')) return EMAIL_RE.test(value);
  const digits = value.replace(/\D/g, '');
  return /^[\d\s()+.-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
}

function validate(body) {
  if (clean(body.sitio_web, 200)) return { spam: true };
  const lead = {
    nombre: oneLine(clean(body.nombre, 80)),
    empresa: oneLine(clean(body.empresa, 100)),
    contacto: oneLine(clean(body.contacto, 120)),
    interes: clean(body.interes, 20),
    producto: clean(body.producto, 400),
    pagina: oneLine(clean(body.pagina, 200)),
  };
  if (lead.nombre.length < 2) return { error: 'nombre' };
  if (!isValidContact(lead.contacto)) return { error: 'contacto' };
  if (!INTERESTS[lead.interes]) return { error: 'interes' };
  if (lead.pagina && !lead.pagina.startsWith('/')) lead.pagina = '';
  return { lead };
}

const encodeHeader = (text) => `=?UTF-8?B?${Buffer.from(text, 'utf8').toString('base64')}?=`;

function sendMail(lead, fecha) {
  if (!fs.existsSync(SMTP_PASSWORD_FILE) || fs.statSync(SMTP_PASSWORD_FILE).size === 0) {
    console.warn('aviso por correo omitido: falta la contraseña SMTP en', SMTP_PASSWORD_FILE);
    return;
  }
  const interest = INTERESTS[lead.interes];
  const replyTo = EMAIL_RE.test(lead.contacto) ? `Reply-To: ${lead.contacto}\r\n` : '';
  const body = [
    'Nueva solicitud de diagnóstico desde agenciamanglar.mx',
    '',
    `Nombre: ${lead.nombre}`,
    `Empresa: ${lead.empresa || '—'}`,
    `Contacto: ${lead.contacto}`,
    `Le interesa: ${interest}`,
    `Qué vende: ${lead.producto || '—'}`,
    `Página: ${lead.pagina || '—'}`,
    `Fecha: ${fecha}`,
    '',
    EMAIL_RE.test(lead.contacto)
      ? 'Puedes responder este correo para escribirle directamente.'
      : 'Dejó un número: escríbele por WhatsApp.',
  ].join('\r\n');
  const message =
    `From: ${encodeHeader('Formulario Agencia Manglar')} <${MAIL_FROM}>\r\n` +
    `To: ${MAIL_TO}\r\n` +
    replyTo +
    `Subject: ${encodeHeader(`Solicitud de diagnóstico: ${lead.nombre} (${interest})`)}\r\n` +
    'MIME-Version: 1.0\r\n' +
    'Content-Type: text/plain; charset=UTF-8\r\n' +
    'Content-Transfer-Encoding: 8bit\r\n' +
    '\r\n' +
    body +
    '\r\n';

  const child = spawn('msmtp', ['-C', MSMTP_CONFIG, '-t'], { stdio: ['pipe', 'ignore', 'pipe'] });
  let stderr = '';
  child.stderr.on('data', (chunk) => (stderr += chunk));
  child.on('error', (err) => console.error('msmtp no se pudo ejecutar:', err.message));
  child.on('close', (code) => {
    if (code === 0) console.log('aviso enviado');
    else console.error(`msmtp terminó con código ${code}: ${stderr.trim()}`);
  });
  child.stdin.end(message);
}

function reply(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  if (req.url !== '/api/diagnostico') return reply(res, 404, { ok: false });
  if (req.method !== 'POST') return reply(res, 405, { ok: false });

  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return reply(res, 403, { ok: false });
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return reply(res, 415, { ok: false });

  const ip = String(req.headers['x-real-ip'] || req.socket.remoteAddress || '');
  if (rateLimited(ip)) return reply(res, 429, { ok: false, error: 'demasiados envíos' });

  let size = 0;
  const chunks = [];
  req.on('data', (chunk) => {
    size += chunk.length;
    if (size > MAX_BODY) {
      reply(res, 413, { ok: false });
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (res.writableEnded) return;
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return reply(res, 400, { ok: false });
    }
    if (!body || typeof body !== 'object') return reply(res, 400, { ok: false });

    const result = validate(body);
    if (result.spam) return reply(res, 200, { ok: true });
    if (result.error) return reply(res, 422, { ok: false, error: result.error });

    const fecha = new Date().toISOString();
    try {
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.appendFileSync(DATA_FILE, JSON.stringify({ fecha, ...result.lead }) + '\n', { mode: 0o600 });
    } catch (err) {
      console.error('no se pudo guardar la solicitud:', err.message);
      return reply(res, 500, { ok: false });
    }
    console.log(`solicitud guardada (${result.lead.interes}, ${result.lead.pagina || 'sin página'})`);
    reply(res, 200, { ok: true });
    sendMail(result.lead, fecha);
  });
});

server.listen(PORT, '127.0.0.1', () => console.log(`manglar-leads escuchando en 127.0.0.1:${PORT}`));
