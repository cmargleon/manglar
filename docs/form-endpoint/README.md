# Receptor del formulario de diagnóstico

Servicio en Node 22 sin dependencias que recibe el formulario de `Contact.astro` en
`POST https://agenciamanglar.mx/api/diagnostico` (el sitio se construye con `PUBLIC_FORM_ENDPOINT=/api/diagnostico`).

- Guarda cada solicitud en `/var/lib/manglar-leads/solicitudes.jsonl` (una línea JSON por solicitud, solo root/servicio).
- Envía un aviso a `contacto@agenciamanglar.mx` desde esa misma cuenta con `msmtp` (Google Workspace, puerto 587).
  Si falta la contraseña, la solicitud se guarda igual y el aviso se omite.
- Valida campos, ignora el campo trampa, acepta solo el origen `https://agenciamanglar.mx` y limita a 5 envíos por IP por hora.

## Archivos en el servidor (`vps`)

| Repo | Servidor |
|---|---|
| `server.mjs` | `/opt/manglar-leads/server.mjs` |
| `manglar-leads.service` | `/etc/systemd/system/manglar-leads.service` |
| `msmtprc` | `/etc/manglar-leads/msmtprc` |
| `nginx-location.conf` | dentro del bloque `server_name agenciamanglar.mx` de `/etc/nginx/sites-enabled/agenciamanglar.mx` |
| — | `/etc/manglar-leads/smtp-password` (contraseña de aplicación de Google, no está en el repo) |

## Operación

```bash
ssh vps 'tail -n 20 /var/lib/manglar-leads/solicitudes.jsonl'   # ver solicitudes
ssh vps 'journalctl -u manglar-leads -n 50 --no-pager'          # registro del servicio
ssh vps 'systemctl restart manglar-leads'                       # tras actualizar server.mjs
```

Contraseña de aplicación (una vez): crearla en https://myaccount.google.com/apppasswords con la cuenta
contacto@agenciamanglar.mx (requiere verificación en dos pasos) y guardarla en el servidor:

```bash
ssh -t vps 'read -rs -p "Contraseña de aplicación: " P && printf %s "${P// /}" > /etc/manglar-leads/smtp-password && unset P && chown manglar-leads: /etc/manglar-leads/smtp-password && chmod 600 /etc/manglar-leads/smtp-password && echo && echo listo'
```
