// Mundo 3D del hero: set de estudio construido con geometría real (plataformas, aro de luz,
// teléfono con ficha, pantalla de LIVE, cámaras, portal de neón). La cámara recorre el set
// con el scroll y al cruzar el portal un círculo revela el contenido real (muro de fotos).
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  Curve,
  CurvePath,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  LineCurve3,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Raycaster,
  SRGBColorSpace,
  Scene,
  Sprite,
  SpriteMaterial,
  TextureLoader,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  VideoTexture,
  WebGLRenderer,
} from 'three';
import type { BufferGeometry, Material, Object3D, Texture } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Assets {
  variants: { name: string; hex: string; src: string }[];
  walls: string[];
  livePoster: string;
  liveVideo: string[];
}

type V3 = [number, number, number];

const C = {
  night: '#1d0611',
  wineDark: '#330a1c',
  wine: '#6a1030',
  crimson: '#8f1640',
  brand: '#e80048',
  rose: '#ff8c95',
  hot: '#ffe6d6',
  ink: '#12070c',
  white: '#ffffff',
};

// Estación del catálogo (aro de luz + teléfono con la ficha)
const CATALOG: V3 = [10, 0.79, 5.5];

const KEYS = {
  wide: [
    { p: [6.5, 5.3, 8.4], t: [-3.3, 3.75, 0.2] }, // TikTok LIVE, cerca y a la derecha
    { p: [11.7, 4.5, 13.9], t: [11.7, 4.1, 5.2] }, // aro del catálogo a la izquierda
    { p: [11.5, 4.3, 12.9], t: [11.6, 4.1, 5.2] }, // se acerca un poco más
    { p: [4.2, 4.4, 4.2], t: [2.2, 2.7, -7] },
    { p: [4, 2.8, -3.6], t: [4, 2.8, -14] },
    { p: [4, 2.8, -11.2], t: [4, 2.8, -15] },
  ],
  tall: [
    { p: [9.8, 6.4, 16.5], t: [0.2, 0.1, 0.1] },
    { p: [12.8, 5.2, 18.6], t: [10, 0.5, 5.5] },
    { p: [12.6, 5, 17.6], t: [10, 0.7, 5.5] },
    { p: [5.6, 5.2, 4.2], t: [4, 1.6, -7] },
    { p: [4, 2.8, -3.6], t: [4, 2.8, -14] },
    { p: [4, 2.8, -11.2], t: [4, 2.8, -15] },
  ],
};
const LAST = KEYS.wide.length - 1;
const PORTAL = new Vector3(4, 2.8, -11.8);
const HERO_ROT = 0.2;
const LIVE_ROT = 0.62;
// Reparto del scroll del hero: [vh recorridos, n]. Se normaliza con el último punto, así que
// los tramos conservan su proporción aunque cambie el alto de .hero-world.is-ready.
// Los tramos con texto completo en pantalla avanzan despacio (pausas); los tránsitos, rápido.
const SCROLL_STOPS: [number, number][] = [
  [0, 0], // 01 quieto
  [30, 0.12],
  [65, 0.7], // 01 se desvanece
  [85, 1.05], // 02 entra
  [175, 2.15], // 02 completo: tramo lento
  [195, 2.5], // 02 sale
  [240, 4.05], // tránsito al portal
  [290, 5], // portal y revelado
  [350, 5], // titular final fijo
];

export async function mountHeroWorld(root: HTMLElement, canvas: HTMLCanvasElement) {
  if (root.dataset.mounted) return;
  root.dataset.mounted = '1';

  const assets: Assets = JSON.parse(canvas.dataset.assets || '{}');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const stage = canvas.parentElement as HTMLElement;

  // ---------- Renderer ----------
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.25 : 1.4));
  renderer.shadowMap.enabled = !isTouch;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;

  const scene = new Scene();
  scene.background = new Color(C.night);
  scene.fog = new Fog(C.night, 22, 76);
  const camera = new PerspectiveCamera(40, 1, 0.1, 160);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.3;
  room.dispose();
  pmrem.dispose();

  // ---------- Materiales ----------
  const std = (color: string, roughness = 0.6, metalness = 0.04) => new MeshStandardMaterial({ color, roughness, metalness });
  const mWine = std(C.wine);
  const mDark = std(C.wineDark, 0.65, 0);
  const mCrimson = std(C.crimson, 0.5);
  const mMetal = std(C.ink, 0.4, 0.45);
  const mGloss = new MeshPhysicalMaterial({ color: C.ink, roughness: 0.25, metalness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const neon = (color: string) => {
    const m = new MeshBasicMaterial({ color });
    m.toneMapped = false;
    return m;
  };
  const nHot = neon(C.hot);
  const nRose = neon(C.rose);
  const nBrand = neon(C.brand);
  const mInk = new MeshBasicMaterial({ color: C.ink });

  // ---------- Helpers de construcción ----------
  const add = <T extends Object3D>(o: T, parent: Object3D = scene) => {
    parent.add(o);
    return o;
  };
  const mesh = (geo: BufferGeometry, mat: Material, pos: V3, parent: Object3D = scene) => {
    const m = new Mesh(geo, mat);
    m.position.set(...pos);
    m.castShadow = m.receiveShadow = true;
    return add(m, parent);
  };
  const box = (mat: Material, pos: V3, size: V3, parent?: Object3D) => mesh(new BoxGeometry(...size), mat, pos, parent);
  const cyl = (mat: Material, pos: V3, r: number, h: number, parent?: Object3D, seg = 64) =>
    mesh(new CylinderGeometry(r, r, h, seg), mat, pos, parent);
  const rod = (a: V3, b: V3, r: number, mat: Material, parent?: Object3D) => {
    const va = new Vector3(...a);
    const vb = new Vector3(...b);
    const m = mesh(new CylinderGeometry(r, r, va.distanceTo(vb), 12), mat, [0, 0, 0], parent);
    m.position.copy(va).add(vb).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), vb.clone().sub(va).normalize());
    return m;
  };
  const ringFlat = (r: number, tube: number, mat: Material, pos: V3, parent?: Object3D) => {
    const m = mesh(new TorusGeometry(r, tube, 10, 100), mat, pos, parent);
    m.rotation.x = Math.PI / 2;
    m.castShadow = false;
    return m;
  };
  const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d')!);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  };
  const glowTex = canvasTex(128, 128, (g) => {
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  });
  const halo = (color: string, size: number, pos: V3, opacity = 0.5, parent: Object3D = scene) => {
    const s = new Sprite(new SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending, fog: false }));
    s.scale.setScalar(size);
    s.position.set(...pos);
    return add(s, parent);
  };

  // ---------- Luces ----------
  add(new HemisphereLight('#ffd9e0', C.night, 0.6));
  const sun = add(new DirectionalLight(C.white, 1.9));
  sun.position.set(3, 12, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 });
  sun.shadow.normalBias = 0.03;
  const rim = add(new DirectionalLight(C.rose, 1.3));
  rim.position.set(-7, 6, -8);
  const portalLight = add(new PointLight(C.brand, 30, 17, 2));
  portalLight.position.set(4, 1.4, -5.9);
  const ringLamp = add(new PointLight(C.hot, 34, 12, 2));
  ringLamp.position.set(CATALOG[0] + 0.4, 4.6, CATALOG[2] + 1.6);

  // ---------- Texturas ----------
  const loader = new TextureLoader();
  const loadTex = (url: string) =>
    loader.loadAsync(url).then((t) => {
      t.colorSpace = SRGBColorSpace;
      return t;
    });
  const loadImg = (url: string) =>
    new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });

  let variantImgs: HTMLImageElement[];
  let wallTex: Texture[];
  let posterTex: Texture;
  try {
    [variantImgs, wallTex, posterTex] = await Promise.all([
      Promise.all(assets.variants.map((v) => loadImg(v.src))),
      Promise.all(assets.walls.map(loadTex)),
      loadTex(assets.livePoster),
    ]);
  } catch {
    renderer.dispose();
    delete root.dataset.mounted;
    return;
  }

  // ---------- Piso y plataforma central ----------
  const floor = mesh(new PlaneGeometry(180, 180), mDark, [0, -0.45, 0]);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  cyl(mWine, [0, -0.1, 0], 13, 0.65, scene, 96);
  cyl(mDark, [0, 0.33, 0], 3.9, 0.3);
  cyl(mCrimson, [0, 0.53, 0], 3.45, 0.15);
  ringFlat(3.5, 0.035, nHot, [0, 0.48, 0]);
  ringFlat(3.83, 0.035, nBrand, [0, 0.48, 0]);

  // ---------- Protagonista: aro de luz + teléfono con la ficha ----------
  cyl(mDark, [CATALOG[0], 0.42, CATALOG[2]], 2.5, 0.48);
  cyl(mCrimson, [CATALOG[0], 0.72, CATALOG[2]], 2.2, 0.14);
  ringFlat(2.21, 0.04, nRose, [CATALOG[0], 0.8, CATALOG[2]]);
  const hero = add(new Group());
  hero.position.set(...CATALOG);
  hero.rotation.y = HERO_ROT;
  const RING_Y = 3.35;
  const ringLight = mesh(new TorusGeometry(1.95, 0.17, 20, 120), nHot, [0, RING_Y, 0], hero);
  ringLight.castShadow = false;
  mesh(new TorusGeometry(1.95, 0.26, 20, 120), mGloss, [0, RING_Y, -0.1], hero);
  mesh(new TorusGeometry(2.2, 0.03, 8, 120), nBrand, [0, RING_Y, -0.16], hero).castShadow = false;
  rod([0, 0, -0.1], [0, RING_Y - 2.15, -0.1], 0.06, mMetal, hero);
  for (let a = 0; a < Math.PI * 2; a += (Math.PI * 2) / 3) rod([0, 0.75, -0.1], [Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8 - 0.1], 0.04, mMetal, hero);
  const ringHalo = halo(C.hot, 9, [0, RING_Y, -0.3], 0.42, hero);

  // Ficha de producto dibujada en canvas (foto + título + variantes + botón)
  const font = (getComputedStyle(document.documentElement).getPropertyValue('--font-jakarta') || 'sans-serif').trim();
  const fichaCanvas = document.createElement('canvas');
  fichaCanvas.width = 540;
  fichaCanvas.height = 1080;
  const fichaTex = new CanvasTexture(fichaCanvas);
  fichaTex.colorSpace = SRGBColorSpace;
  fichaTex.anisotropy = 4;
  const pill = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  const drawFicha = (idx: number) => {
    const g = fichaCanvas.getContext('2d')!;
    const img = variantImgs[idx];
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, 540, 1080);
    // Foto 3:4 recortada a 540×700
    const sh = Math.min((img.width * 700) / 540, img.height);
    g.drawImage(img, 0, (img.height - sh) * 0.25, img.width, sh, 0, 0, 540, 700);
    g.fillStyle = C.brand;
    pill(g, 24, 24, 150, 44, 22);
    g.fillStyle = '#fff';
    g.font = `700 22px ${font}, sans-serif`;
    g.fillText('NUEVO', 58, 54);
    g.fillStyle = '#16161a';
    g.font = `700 34px ${font}, sans-serif`;
    g.fillText('Suéter navideño', 28, 762);
    g.fillStyle = '#6b6b76';
    g.font = `500 24px ${font}, sans-serif`;
    g.fillText(`Mujer · Tejido de punto · ${assets.variants[idx].name}`, 28, 802);
    assets.variants.forEach((v, i) => {
      g.beginPath();
      g.arc(52 + i * 66, 868, 22, 0, Math.PI * 2);
      g.fillStyle = v.hex;
      g.fill();
      g.lineWidth = i === idx ? 5 : 2;
      g.strokeStyle = i === idx ? C.brand : '#d5d5dc';
      g.beginPath();
      g.arc(52 + i * 66, 868, 28, 0, Math.PI * 2);
      g.stroke();
    });
    g.fillStyle = '#16161a';
    pill(g, 28, 944, 484, 92, 46);
    g.fillStyle = '#fff';
    g.font = `700 30px ${font}, sans-serif`;
    g.textAlign = 'center';
    g.fillText('Ficha lista para publicar', 270, 1000);
    g.textAlign = 'left';
    fichaTex.needsUpdate = true;
  };
  let variant = 0;
  drawFicha(0);

  const phone = add(new Group(), hero);
  phone.position.set(0, RING_Y, 0.35);
  const phoneBody = box(mGloss, [0, 0, 0], [1.5, 3.0, 0.14], phone);
  const phoneScreen = mesh(new PlaneGeometry(1.36, 2.72), new MeshBasicMaterial({ map: fichaTex, toneMapped: false }), [0, 0, 0.075], phone);
  phoneScreen.castShadow = false;
  box(nBrand, [0, 0, -0.01], [1.56, 3.06, 0.06], phone).castShadow = false;

  // ---------- Estación TikTok LIVE ----------
  const live = add(new Group());
  live.position.set(0, 0.6, 0);
  live.rotation.y = LIVE_ROT;
  live.scale.setScalar(1.5);
  rod([0, 0, 0], [0, 0.75, 0], 0.07, mMetal, live);
  cyl(mMetal, [0, 0.05, 0], 0.7, 0.1, live);
  const liveFrame = box(mGloss, [0, 2.45, 0], [1.9, 3.4, 0.16], live);
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  assets.liveVideo.forEach((src) => {
    const s = document.createElement('source');
    s.src = src;
    s.type = src.endsWith('.webm') ? 'video/webm' : 'video/mp4';
    video.append(s);
  });
  const liveMat = new MeshBasicMaterial({ map: posterTex });
  mesh(new PlaneGeometry(1.74, 3.22), liveMat, [0, 2.45, 0.085], live).castShadow = false;
  video.addEventListener('playing', () => {
    const vt = new VideoTexture(video);
    vt.colorSpace = SRGBColorSpace;
    liveMat.map = vt;
    liveMat.needsUpdate = true;
  }, { once: true });
  // Interfaz del LIVE dibujada sobre el video: etiqueta EN VIVO y comentarios que van subiendo
  const UI_W = 435;
  const UI_H = 805;
  const uiCanvas = document.createElement('canvas');
  uiCanvas.width = UI_W;
  uiCanvas.height = UI_H;
  const uiTex = new CanvasTexture(uiCanvas);
  uiTex.colorSpace = SRGBColorSpace;
  const uiMat = new MeshBasicMaterial({ map: uiTex, transparent: true });
  uiMat.toneMapped = false;
  mesh(new PlaneGeometry(1.74, 3.22), uiMat, [0, 2.45, 0.092], live).castShadow = false;
  const COMMENTS = [
    ['Ana', '¿Tienen talla M?', '#ff8c95'],
    ['Luis R.', '¿Hacen envíos a Monterrey?', '#8ec5ff'],
    ['Sofi G.', '¿Qué otros colores hay?', '#ffd27a'],
    ['Carlos M.', '¿El suéter es de algodón?', '#9be7b0'],
    ['Mariana B.', 'Me encanta el beige 😍', '#d7a6ff'],
    ['Paty', '¿Cuánto tarda el envío?', '#ff8c95'],
    ['Diego', 'Ya lo agregué al carrito', '#8ec5ff'],
  ];
  const ROW = 58;
  const STEP = 1.5; // segundos entre comentarios
  const drawLiveUi = (t: number) => {
    const g = uiCanvas.getContext('2d')!;
    g.clearRect(0, 0, UI_W, UI_H);
    const top = g.createLinearGradient(0, 0, 0, 130);
    top.addColorStop(0, 'rgba(0,0,0,.55)');
    top.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = top;
    g.fillRect(0, 0, UI_W, 130);
    const bottom = g.createLinearGradient(0, UI_H - 420, 0, UI_H);
    bottom.addColorStop(0, 'rgba(0,0,0,0)');
    bottom.addColorStop(1, 'rgba(0,0,0,.72)');
    g.fillStyle = bottom;
    g.fillRect(0, UI_H - 420, UI_W, 420);

    // Encabezado: avatar, nombre y etiqueta EN VIVO con punto que parpadea
    g.fillStyle = C.brand;
    g.beginPath();
    g.arc(42, 44, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.font = `800 26px ${font}, sans-serif`;
    g.textAlign = 'center';
    g.fillText('M', 42, 53);
    g.textAlign = 'left';
    g.font = `700 22px ${font}, sans-serif`;
    g.fillText('Manglar LIVE', 78, 40);
    g.fillStyle = C.brand;
    pill(g, 78, 50, 118, 30, 15);
    g.fillStyle = `rgba(255,255,255,${0.55 + Math.sin(t * 5) * 0.45})`;
    g.beginPath();
    g.arc(94, 65, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.font = `800 17px ${font}, sans-serif`;
    g.fillText('EN VIVO', 106, 71);

    // Comentarios: el más nuevo entra desde abajo y empuja a los demás
    const k = t / STEP;
    const idx = Math.floor(k);
    const slide = 1 - Math.pow(1 - Math.min(1, (k - idx) * 3.2), 3);
    const baseY = UI_H - 96;
    for (let r = 0; r < 5; r++) {
      const [name, text, color] = COMMENTS[(idx - r + COMMENTS.length * 100) % COMMENTS.length];
      const y = baseY - (r + slide - 1) * ROW;
      const alpha = r === 0 ? slide : r >= 3 ? Math.max(0, 1 - (r - 3 + slide) * 0.5) : 1;
      if (alpha <= 0) continue;
      g.globalAlpha = alpha;
      g.font = `600 19px ${font}, sans-serif`;
      const w = Math.min(UI_W - 40, 74 + Math.max(g.measureText(text).width, g.measureText(name).width));
      g.fillStyle = 'rgba(0,0,0,.38)';
      pill(g, 14, y - 25, w, 50, 25);
      g.fillStyle = color;
      g.beginPath();
      g.arc(39, y, 17, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#16161a';
      g.font = `800 17px ${font}, sans-serif`;
      g.textAlign = 'center';
      g.fillText(name[0], 39, y + 6);
      g.textAlign = 'left';
      g.fillStyle = color;
      g.font = `700 15px ${font}, sans-serif`;
      g.fillText(name, 66, y - 5);
      g.fillStyle = '#fff';
      g.font = `600 19px ${font}, sans-serif`;
      g.fillText(text, 66, y + 16);
    }
    g.globalAlpha = 1;

    // Barra para escribir
    g.fillStyle = 'rgba(255,255,255,.16)';
    pill(g, 14, UI_H - 56, UI_W - 28, 40, 20);
    g.fillStyle = 'rgba(255,255,255,.75)';
    g.font = `500 17px ${font}, sans-serif`;
    g.fillText('Escribe algo…', 32, UI_H - 30);
    uiTex.needsUpdate = true;
  };
  drawLiveUi(0);
  halo(C.brand, 5, [0, 2.6, -0.4], 0.35, live);
  // Corazones que suben junto a la pantalla
  const heartTex = canvasTex(64, 64, (g) => {
    g.fillStyle = '#fff';
    g.font = '52px sans-serif';
    g.textAlign = 'center';
    g.fillText('♥', 32, 50);
  });
  const hearts = Array.from({ length: 7 }, (_, i) => {
    const s = new Sprite(new SpriteMaterial({ map: heartTex, color: i % 2 ? C.rose : C.brand, transparent: true, depthWrite: false, fog: false }));
    s.userData = { off: i / 7, x: 0.62 + (i % 3) * 0.1 };
    return add(s, live);
  });

  // ---------- Cámaras de estudio y softboxes ----------
  const studioCam = (x: number, y: number, z: number, rot: number) => {
    const g = add(new Group());
    g.position.set(x, y, z);
    g.rotation.y = rot;
    box(mGloss, [0, 2, 0], [0.9, 0.6, 1.1], g);
    box(mMetal, [0, 2.43, 0.03], [0.55, 0.23, 0.28], g);
    cyl(mMetal, [0, 2, 0.68], 0.29, 0.55, g, 32).rotation.x = Math.PI / 2;
    cyl(mInk, [0, 2, 0.98], 0.25, 0.04, g, 32).rotation.x = Math.PI / 2;
    box(nBrand, [0.46, 2.12, -0.2], [0.02, 0.08, 0.3], g).castShadow = false;
    rod([0, 0, 0], [0, 1.7, 0], 0.045, mMetal, g);
    for (let a = 0; a < Math.PI * 2; a += (Math.PI * 2) / 3) rod([0, 1.3, 0], [Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65], 0.04, mMetal, g);
    return g;
  };
  box(mWine, [-5.6, 0.45, 5.3], [3.6, 0.6, 3]);
  studioCam(-4.7, 0.75, 5.1, 2.3);
  studioCam(7.2, 0.2, -1.6, -0.9);
  const softbox = (x: number, z: number, rot: number) => {
    const g = add(new Group());
    g.position.set(x, 0.2, z);
    g.rotation.y = rot;
    rod([0, 0, 0], [0, 2.4, 0], 0.045, mMetal, g);
    for (let a = 0; a < Math.PI * 2; a += (Math.PI * 2) / 3) rod([0, 0.9, 0], [Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6], 0.035, mMetal, g);
    box(mGloss, [0, 2.9, -0.12], [1.5, 1.5, 0.3], g);
    box(nHot, [0, 2.9, 0.05], [1.36, 1.36, 0.04], g).castShadow = false;
    halo(C.hot, 4.5, [0, 2.9, 0.4], 0.22, g);
  };
  softbox(5.9, -2.4, -0.6);
  softbox(-2.8, -3.6, 0.3);

  // ---------- Muros con fotos del catálogo ----------
  let wallIdx = 0;
  const photoWall = (x: number, z: number, w: number, h: number, d: number, count: number, rot = 0) => {
    const g = add(new Group());
    g.position.set(x, 0.2, z);
    g.rotation.y = rot;
    box(mWine, [0, h / 2, 0], [w, h, d], g);
    const pw = Math.min((w - 0.5) / count - 0.2, (h - 1) * 0.75);
    const ph = pw / 0.75;
    for (let i = 0; i < count; i++) {
      const px = (i - (count - 1) / 2) * (pw + 0.3);
      box(mDark, [px, h * 0.55, d / 2 + 0.03], [pw + 0.16, ph + 0.16, 0.08], g);
      mesh(new PlaneGeometry(pw, ph), new MeshBasicMaterial({ map: wallTex[wallIdx++ % wallTex.length], toneMapped: false }), [px, h * 0.55, d / 2 + 0.075], g).castShadow = false;
    }
    for (let i = 0; i < 4; i++) {
      const rx = -w / 2 + 0.35 + (i * (w - 0.7)) / 3;
      rod([rx, h, d / 2], [rx, h + 0.6, d / 2], 0.028, nRose, g);
    }
    rod([-w / 2 + 0.35, h + 0.6, d / 2], [w / 2 - 0.35, h + 0.6, d / 2], 0.035, nRose, g);
  };
  photoWall(-7, -4, 4, 5, 3, 0, 0.25);
  photoWall(-3.2, -8.4, 5, 4.2, 3, 0, 0.1);
  photoWall(10.4, -8.6, 3.6, 5, 3, 1, -0.5);
  photoWall(-9, 3.4, 3.4, 3.8, 3, 0, 0.9);

  // ---------- Escalera decorativa, cubos y parrilla de luces ----------
  for (let i = 0; i < 7; i++) box(mWine, [3.9 + i * 0.49, 0.12 + i * 0.19, 5.4], [0.48, 0.24 + i * 0.38, 2.1]);
  for (let i = 0; i < 3; i++) box(i % 2 ? mCrimson : mWine, [-7 + i * 3.3, 0.6, -11.5], [1.5, 1.2, 1.5]);
  rod([-7, 8, -4], [8, 8, -4], 0.06, mMetal);
  for (let x = -6; x < 9; x += 3) {
    rod([x, 8, -4], [x, 7.4, -4], 0.04, mMetal);
    box(mInk, [x, 7.2, -4], [0.9, 0.3, 0.75]).rotation.x = 0.4;
    const face = box(nHot, [x, 7.03, -3.9], [0.75, 0.035, 0.6]);
    face.rotation.x = 0.4;
    face.castShadow = false;
  }

  // Perchero con prendas de colores
  const rack = add(new Group());
  rack.position.set(8.8, 0.2, -4.4);
  rack.rotation.y = -0.6;
  rod([-1.3, 0, 0], [-1.3, 2.9, 0], 0.045, mMetal, rack);
  rod([1.3, 0, 0], [1.3, 2.9, 0], 0.045, mMetal, rack);
  rod([-1.45, 2.9, 0], [1.45, 2.9, 0], 0.045, mMetal, rack);
  rod([-1.3, 0.05, -0.5], [-1.3, 0.05, 0.5], 0.04, mMetal, rack);
  rod([1.3, 0.05, -0.5], [1.3, 0.05, 0.5], 0.04, mMetal, rack);
  ['#c4161c', '#1f4a34', '#1f6fd1', '#e6dccb', '#16161a'].forEach((hex, i) => {
    const gx = -0.9 + i * 0.45;
    const cloth = std(hex, 0.9, 0);
    rod([gx, 2.9, 0], [gx, 2.72, 0], 0.015, mMetal, rack);
    box(cloth, [gx, 1.92, 0], [0.12, 1.5, 1.05], rack);
    box(cloth, [gx, 2.3, 0], [0.11, 0.55, 1.5], rack);
  });

  // ---------- Portal de neón ----------
  const archPath = new CurvePath<Vector3>();
  archPath.add(new LineCurve3(new Vector3(-2, 0, 0), new Vector3(-2, 3.2, 0)));
  class ArchTop extends Curve<Vector3> {
    getPoint(t: number, out = new Vector3()) {
      return out.set(-Math.cos(t * Math.PI) * 2, 3.2 + Math.sin(t * Math.PI) * 2, 0);
    }
  }
  archPath.add(new ArchTop());
  archPath.add(new LineCurve3(new Vector3(2, 3.2, 0), new Vector3(2, 0, 0)));
  const arch = (r: number, mat: Material, pos: V3, scale = 1) => {
    const m = mesh(new TubeGeometry(archPath, 100, r / scale, 14, false), mat, pos);
    m.scale.set(scale, scale, 1);
    return m;
  };
  arch(0.27, mWine, [4, 0.45, -7]);
  arch(0.05, nHot, [4, 0.45, -6.72]).castShadow = false;
  [nBrand, nRose, nHot, nBrand].forEach((mat, i) => {
    arch(0.035, mat, [4, 0.45, -6.86 - i * 0.02], 0.9 - i * 0.075).castShadow = false;
  });
  for (const z of [-8.5, -10, -11.5]) {
    arch(0.18, mDark, [4, 0.45, z]);
    arch(0.032, z === -10 ? nRose : nHot, [4, 0.45, z + 0.19]).castShadow = false;
  }
  box(mDark, [4, 0.13, -9.2], [5, 0.4, 6]);
  for (const s of [-1, 1]) rod([4 + s * 1.8, 0.36, -6.8], [4 + s * 1.8, 0.36, -12], 0.025, nBrand);
  for (let i = 0; i < 4; i++) {
    box(mWine, [4, 0.09 + i * 0.08, -4.3 - i * 0.55], [4.6, 0.16 + i * 0.16, 0.55]);
    rod([1.75, 0.18 + i * 0.16, -4.02 - i * 0.55], [6.25, 0.18 + i * 0.16, -4.02 - i * 0.55], 0.018, i % 2 ? nRose : nBrand);
  }
  halo(C.brand, 13, [4, 3, -7.4], 0.3);
  halo(C.rose, 7, [4, 3.4, -6.5], 0.22);

  // Cortinas que se abren al acercarse
  const curtains = add(new Group());
  curtains.position.copy(PORTAL);
  const curtainTex = (side: number) =>
    canvasTex(512, 640, (g) => {
      g.beginPath();
      g.moveTo(0, 640);
      g.lineTo(0, 256);
      g.arc(256, 256, 256, Math.PI, 0);
      g.lineTo(512, 640);
      g.closePath();
      g.clip();
      g.beginPath();
      g.rect(side < 0 ? 0 : 256, 0, 256, 640);
      g.clip();
      const grad = g.createLinearGradient(0, 0, 512, 0);
      grad.addColorStop(0, '#1d0611');
      grad.addColorStop(0.24, '#7a1638');
      grad.addColorStop(0.5, '#e0456f');
      grad.addColorStop(0.76, '#7a1638');
      grad.addColorStop(1, '#1d0611');
      g.fillStyle = grad;
      g.fillRect(0, 0, 512, 640);
      for (let x = side < 0 ? 12 : 268; x < (side < 0 ? 256 : 512); x += 30) {
        const fold = g.createLinearGradient(x, 0, x + 24, 0);
        fold.addColorStop(0, 'rgba(255,255,255,.02)');
        fold.addColorStop(0.45, 'rgba(255,214,222,.22)');
        fold.addColorStop(1, 'rgba(20,2,10,.36)');
        g.fillStyle = fold;
        g.fillRect(x, 0, 25, 640);
      }
      g.fillStyle = C.hot;
      g.fillRect(side < 0 ? 248 : 256, 0, 8, 640);
    });
  const curtainGeo = new PlaneGeometry(3.85, 4.7);
  const curtainMatL = new MeshBasicMaterial({ map: curtainTex(-1), transparent: true, alphaTest: 0.01 });
  const curtainMatR = new MeshBasicMaterial({ map: curtainTex(1), transparent: true, alphaTest: 0.01 });
  const curtainL = mesh(curtainGeo, curtainMatL, [0, 0, 0], curtains);
  const curtainR = mesh(curtainGeo, curtainMatR, [0, 0, 0.01], curtains);
  curtainL.castShadow = curtainR.castShadow = false;

  // ---------- Cámara: recorrido por puntos clave ----------
  const curve = (keys: { p: number[]; t: number[] }[], k: 'p' | 't') =>
    new CatmullRomCurve3(keys.map((e) => new Vector3(...(e[k] as V3))), false, 'centripetal');
  const paths = {
    wide: { p: curve(KEYS.wide, 'p'), t: curve(KEYS.wide, 't') },
    tall: { p: curve(KEYS.tall, 'p'), t: curve(KEYS.tall, 't') },
  };

  let viewW = 0;
  let viewH = 0;
  const resize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h || (w === viewW && h === viewH)) return;
    viewW = w;
    viewH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 52 : 40;
    camera.updateProjectionMatrix();
  };

  // ---------- Interacción ----------
  const mouse = new Vector2();
  const mouseT = new Vector2();
  const ndc = new Vector2(9, 9);
  const ray = new Raycaster();
  const phoneParts = [phoneBody, phoneScreen];
  let hover = false;
  if (!isTouch) {
    window.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      mouseT.copy(ndc).clampScalar(-1, 1);
    }, { passive: true });
  }
  let clock = 0;
  let pulse = 0;
  let lastSwap = 0;
  let uiDrawn = 0;
  const nextVariant = () => {
    variant = (variant + 1) % assets.variants.length;
    drawFicha(variant);
    lastSwap = clock;
    pulse = 1;
  };
  // Aviso flotante sobre la pantalla; se quita al primer clic
  const tapTex = canvasTex(512, 128, (g) => {
    g.fillStyle = '#fff';
    pill(g, 6, 14, 500, 100, 50);
    g.fillStyle = C.brand;
    g.font = '56px sans-serif';
    g.fillText('♥', 40, 84);
    g.fillStyle = '#16161a';
    g.font = `800 44px ${font}, sans-serif`;
    g.fillText('Toca el video', 104, 80);
  });
  const tapMat = new SpriteMaterial({ map: tapTex, transparent: true, depthWrite: false, fog: false });
  tapMat.toneMapped = false;
  const tapHint = add(new Sprite(tapMat), live);
  tapHint.scale.set(1.3, 0.325, 1);
  let tapped = false;

  // Regalos del LIVE: al hacer clic en el video salen rosas, corazones y ositos al azar
  // Ilustraciones propias tipo sticker (borde blanco, degradado y brillo), dibujadas en canvas
  // para que se vean igual en cualquier dispositivo.
  type Shape = { d: Path2D; fill: string | CanvasGradient; line?: string };
  const sticker = (build: (g: CanvasRenderingContext2D) => { shapes: Shape[]; details: (g: CanvasRenderingContext2D) => void }) =>
    canvasTex(256, 256, (g) => {
      const { shapes, details } = build(g);
      g.lineJoin = g.lineCap = 'round';
      // Pasada 1: silueta blanca gruesa (el borde del sticker)
      g.shadowColor = 'rgba(40, 0, 16, 0.35)';
      g.shadowBlur = 10;
      g.shadowOffsetY = 5;
      for (const sh of shapes) {
        g.strokeStyle = g.fillStyle = '#fff';
        g.lineWidth = 22;
        g.stroke(sh.d);
        g.fill(sh.d);
      }
      g.shadowColor = 'transparent';
      // Pasada 2: color
      for (const sh of shapes) {
        g.fillStyle = sh.fill;
        g.fill(sh.d);
        if (sh.line) {
          g.strokeStyle = sh.line;
          g.lineWidth = 4;
          g.stroke(sh.d);
        }
      }
      details(g);
    });
  const radial = (g: CanvasRenderingContext2D, x: number, y: number, r: number, a: string, b: string) => {
    const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
    gr.addColorStop(0, a);
    gr.addColorStop(1, b);
    return gr;
  };
  const circle = (x: number, y: number, r: number, ry = r) => {
    const d = new Path2D();
    d.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
    return d;
  };
  const shine = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot: number, alpha = 0.7) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.fillStyle = `rgba(255,255,255,${alpha})`;
    g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };

  const heartSticker = sticker((g) => {
    const d = new Path2D('M128 222 C 60 170 26 128 26 88 C 26 54 52 32 82 32 C 102 32 119 43 128 60 C 137 43 154 32 174 32 C 204 32 230 54 230 88 C 230 128 196 170 128 222 Z');
    return {
      shapes: [{ d, fill: radial(g, 128, 110, 130, '#ff7a9c', '#e80048'), line: '#b3003a' }],
      details: (c) => {
        shine(c, 82, 78, 26, 14, -0.6);
        shine(c, 58, 112, 7, 7, 0, 0.6);
      },
    };
  });

  const roseSticker = sticker((g) => {
    const stem = new Path2D('M122 150 C 116 180 120 205 128 232 L 142 228 C 134 204 132 180 138 152 Z');
    const leafL = new Path2D('M124 192 C 96 196 76 182 68 158 C 96 152 116 166 124 192 Z');
    const leafR = new Path2D('M136 180 C 162 180 182 164 188 140 C 162 138 142 154 136 180 Z');
    const bloom = new Path2D('M128 26 C 170 22 204 52 200 96 C 198 136 166 162 128 160 C 90 162 58 136 56 96 C 52 52 86 22 128 26 Z');
    const green = g.createLinearGradient(0, 140, 0, 232);
    green.addColorStop(0, '#3fbf6b');
    green.addColorStop(1, '#1f7a41');
    return {
      shapes: [
        { d: stem, fill: green, line: '#14592e' },
        { d: leafL, fill: green, line: '#14592e' },
        { d: leafR, fill: green, line: '#14592e' },
        { d: bloom, fill: radial(g, 128, 92, 82, '#ff6f8f', '#d1003f'), line: '#99002f' },
      ],
      details: (c) => {
        // Pétalos en espiral
        c.strokeStyle = '#99002f';
        c.lineWidth = 5;
        c.lineCap = 'round';
        for (const path of [
          'M82 78 C 96 48 150 44 172 76',
          'M76 108 C 96 142 158 142 180 108',
          'M104 92 C 106 70 148 68 152 92 C 154 112 110 116 104 92',
          'M120 92 C 122 82 134 82 136 92',
          'M172 76 C 178 98 168 120 150 128',
        ]) c.stroke(new Path2D(path));
        shine(c, 96, 60, 18, 8, -0.5, 0.55);
      },
    };
  });

  const bearSticker = sticker((g) => {
    const fur = radial(g, 128, 136, 100, '#d9a066', '#a8693a');
    return {
      shapes: [
        { d: circle(64, 70, 34), fill: fur, line: '#74431f' },
        { d: circle(192, 70, 34), fill: fur, line: '#74431f' },
        { d: circle(128, 136, 92, 86), fill: fur, line: '#74431f' },
      ],
      details: (c) => {
        c.fillStyle = '#f3cfa3';
        c.fill(circle(64, 72, 17));
        c.fill(circle(192, 72, 17));
        c.fill(circle(128, 166, 38, 30));
        c.fillStyle = 'rgba(255, 110, 140, 0.55)';
        c.fill(circle(74, 158, 15, 11));
        c.fill(circle(182, 158, 15, 11));
        c.fillStyle = '#2a1508';
        c.fill(circle(96, 124, 11, 13));
        c.fill(circle(160, 124, 11, 13));
        c.fill(circle(128, 152, 13, 9));
        c.strokeStyle = '#2a1508';
        c.lineWidth = 4;
        c.lineCap = 'round';
        c.stroke(new Path2D('M128 160 L 128 172 M112 176 C 118 184 126 184 128 172 C 130 184 138 184 144 176'));
        shine(c, 92, 119, 4, 4, 0, 0.95);
        shine(c, 156, 119, 4, 4, 0, 0.95);
        shine(c, 124, 149, 4, 2.5, 0, 0.6);
        shine(c, 86, 84, 22, 9, -0.5, 0.3);
      },
    };
  });
  const giftTex = [roseSticker, heartSticker, bearSticker];
  type Gift = { s: Sprite; v: Vector3; age: number; life: number; size: number; spin: number };
  const gifts: Gift[] = Array.from({ length: 36 }, () => {
    const sp = new Sprite(new SpriteMaterial({ transparent: true, depthWrite: false, fog: false }));
    sp.material.toneMapped = false;
    sp.visible = false;
    add(sp);
    return { s: sp, v: new Vector3(), age: 0, life: 0, size: 1, spin: 0 };
  });
  let giftCursor = 0;
  const toCam = new Vector3();
  const spawnGifts = (at: Vector3) => {
    toCam.copy(camera.position).sub(at).normalize();
    const count = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const gf = gifts[giftCursor++ % gifts.length];
      gf.s.material.map = giftTex[Math.floor(Math.random() * giftTex.length)];
      gf.s.material.needsUpdate = true;
      gf.s.position.copy(at).addScaledVector(toCam, 0.35 + Math.random() * 0.3);
      gf.v.set((Math.random() - 0.5) * 2.6, 1.6 + Math.random() * 2.4, (Math.random() - 0.5) * 1.2).addScaledVector(toCam, 0.6);
      gf.age = -i * 0.04;
      gf.life = 1.3 + Math.random() * 0.8;
      gf.size = 0.42 + Math.random() * 0.4;
      gf.spin = (Math.random() - 0.5) * 2.4;
      gf.s.visible = true;
    }
  };

  stage.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    const r = stage.getBoundingClientRect();
    ray.setFromCamera(new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    if (ray.intersectObjects(phoneParts, false).length) nextVariant();
    const hit = ray.intersectObject(liveFrame, false)[0];
    if (hit) {
      spawnGifts(hit.point);
      tapped = true;
    }
  });

  const fades = root.querySelectorAll<HTMLElement>('[data-hero-fade]');
  const shade = root.querySelector<HTMLElement>('.hero-world__shade');
  const bar = root.querySelector<HTMLElement>('[data-hero-progress]');
  const chapter = root.querySelector<HTMLElement>('[data-hero-chapter]');
  const css = root.style;

  // ---------- Bucle ----------
  let target = 0;
  let progress = 0;
  let n = 0;
  let prev = performance.now();
  let running = false;
  let raf = 0;
  const pos = new Vector3();
  const look = new Vector3();
  const proj = new Vector3();
  const { smoothstep, damp, lerp, clamp } = MathUtils;

  const scrollToN = (p: number) => {
    const total = SCROLL_STOPS[SCROLL_STOPS.length - 1][0];
    const at = p * total;
    for (let i = 1; i < SCROLL_STOPS.length; i++) {
      const [s1, n1] = SCROLL_STOPS[i];
      if (at <= s1) {
        const [s0, n0] = SCROLL_STOPS[i - 1];
        return Math.min(lerp(n0, n1, s1 > s0 ? (at - s0) / (s1 - s0) : 1), LAST);
      }
    }
    return LAST;
  };

  const readScroll = () => {
    const r = root.getBoundingClientRect();
    const range = r.height - window.innerHeight;
    progress = range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    target = scrollToN(progress);
  };

  let wallHydrated = false;
  const hydrateWall = () => {
    if (wallHydrated) return;
    wallHydrated = true;
    root.querySelectorAll<HTMLImageElement>('img[data-wall-src]').forEach((img) => {
      img.src = img.dataset.wallSrc!;
      img.removeAttribute('data-wall-src');
    });
  };

  const frame = (now: number) => {
    const dt = Math.min((now - prev) / 1000, 0.05);
    prev = now;
    clock += dt;
    n = damp(n, target, 3.5, dt);
    if (!wallHydrated && n > 2.2) hydrateWall();
    mouse.lerp(mouseT, 1 - Math.exp(-dt * 4));

    const path = camera.aspect < 0.8 ? paths.tall : paths.wide;
    const u = clamp(n / LAST, 0, 1);
    path.p.getPoint(u, pos);
    path.t.getPoint(u, look);
    // En pantallas anchas el aro se recorre a la izquierda para dejarle aire al texto
    const stop = smoothstep(n, 0.45, 1) * (1 - smoothstep(n, 2.1, 2.7));
    look.x += stop * clamp((camera.aspect - 1.35) * 1.5, 0, 1.6);
    // Parallax con el mouse, que se apaga al entrar al portal
    const free = 1 - smoothstep(n, 3.4, 4.1);
    pos.x += mouse.x * 0.5 * free;
    pos.y += mouse.y * 0.28 * free;
    // Alinea la cámara con el eje del portal antes de cruzarlo
    const axis = smoothstep(n, 3.55, 4.05);
    pos.x = lerp(pos.x, 4, axis);
    pos.y = lerp(pos.y, 2.8, axis);
    look.x = lerp(look.x, 4, axis);
    look.y = lerp(look.y, 2.8, axis);
    camera.position.copy(pos);
    camera.lookAt(look);

    // Protagonista: flota, sigue al mouse y cambia de variante
    hero.rotation.y = damp(hero.rotation.y, HERO_ROT + mouse.x * 0.22, 4, dt);
    live.rotation.y = damp(live.rotation.y, LIVE_ROT + mouse.x * 0.2, 4, dt);
    phone.position.y = RING_Y + Math.sin(clock * 1.2) * 0.07;
    phone.rotation.x = damp(phone.rotation.x, -mouse.y * 0.14, 4, dt);
    phone.rotation.z = Math.sin(clock * 0.8) * 0.025;
    pulse = damp(pulse, 0, 6, dt);
    let hoverPhone = false;
    if (n < 0.9 && !isTouch) {
      ray.setFromCamera(ndc, camera);
      hover = ray.intersectObject(liveFrame, false).length > 0;
    } else if (n > 0.6 && n < 2.7 && !isTouch) {
      ray.setFromCamera(ndc, camera);
      hover = hoverPhone = ray.intersectObjects(phoneParts, false).length > 0;
    } else hover = false;
    phone.scale.setScalar(damp(phone.scale.x, (hoverPhone ? 1.07 : 1) + pulse * 0.08, 8, dt));
    phone.rotation.y = pulse * 0.5;
    stage.style.cursor = hover ? 'pointer' : '';
    if (clock - lastSwap > 3.2) nextVariant();
    ringHalo.material.opacity = 0.4 + Math.sin(clock * 1.6) * 0.05;
    portalLight.intensity = 30 + Math.sin(clock * 1.4) * 4;

    // LIVE: corazones y video cuando la cámara se acerca
    for (const h of hearts) {
      const k = (clock * 0.28 + h.userData.off) % 1;
      h.position.set(h.userData.x + Math.sin(k * 9 + h.userData.off * 20) * 0.1, 1.5 + k * 2.6, 0.14);
      h.material.opacity = Math.sin(k * Math.PI);
      h.scale.setScalar(0.22 + k * 0.16);
    }
    tapHint.position.set(0, 4.42 + Math.sin(clock * 2.2) * 0.04, 0.12);
    tapMat.opacity = damp(tapMat.opacity, tapped ? 0 : 1, 6, dt);
    tapHint.visible = tapMat.opacity > 0.02;
    for (const gf of gifts) {
      if (!gf.s.visible) continue;
      gf.age += dt;
      if (gf.age < 0) continue;
      const k = gf.age / gf.life;
      if (k >= 1) {
        gf.s.visible = false;
        continue;
      }
      gf.v.y -= 1.1 * dt;
      gf.s.position.addScaledVector(gf.v, dt);
      gf.s.material.rotation = gf.spin * gf.age;
      gf.s.material.opacity = k > 0.7 ? (1 - k) / 0.3 : 1;
      // Entra con un pequeño rebote
      const pop = Math.min(1, gf.age / 0.18);
      gf.s.scale.setScalar(gf.size * (pop + Math.sin(pop * Math.PI) * 0.35));
    }
    if (n < 1.3 && clock - uiDrawn > 0.1) {
      uiDrawn = clock;
      drawLiveUi(clock);
    }
    if (n < 1.2) {
      if (video.paused) video.play().catch(() => {});
    } else if (!video.paused) video.pause();

    // Portal: cortinas y revelado circular del contenido real
    const open = smoothstep(n, 4.05, 4.8);
    curtainL.position.x = -open * 1.72;
    curtainR.position.x = open * 1.72;
    const curtainOp = 1 - smoothstep(n, 4.78, 4.96);
    curtainMatL.opacity = curtainMatR.opacity = curtainOp;
    curtains.visible = curtainOp > 0.01;

    const reveal = smoothstep(n, 4.3, 4.98);
    camera.updateMatrixWorld();
    proj.copy(PORTAL).project(camera);
    css.setProperty('--reveal-r', `${Math.sqrt(reveal) * Math.hypot(viewW, viewH)}px`);
    css.setProperty('--reveal-x', `${clamp((proj.x + 1) * 50, 0, 100)}%`);
    css.setProperty('--reveal-y', `${clamp((1 - proj.y) * 50, 0, 100)}%`);
    root.classList.toggle('is-revealed', reveal > 0.55);

    const out = 1 - smoothstep(n, 0.12, 0.7);
    if (shade) shade.style.opacity = String(out);
    fades.forEach((el) => {
      el.style.opacity = String(out);
      el.style.transform = `translate3d(0, ${-(1 - out) * 50}px, 0)`;
      el.style.visibility = out < 0.02 ? 'hidden' : '';
    });
    // Capítulo del catálogo: aparece mientras la cámara está frente al aro
    if (chapter) {
      const on = smoothstep(n, 0.7, 1.05) * (1 - smoothstep(n, 2.15, 2.5));
      chapter.style.opacity = String(on);
      chapter.style.transform = `translate3d(0, ${(1 - smoothstep(n, 0.7, 1.05)) * 40 - smoothstep(n, 2.15, 2.5) * 40}px, 0)`;
      chapter.style.visibility = on < 0.02 ? 'hidden' : 'visible';
    }
    if (bar) bar.style.transform = `scaleX(${progress})`;

    if (reveal < 1) renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };

  const play = () => {
    if (running || window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)').matches) return;
    running = true;
    prev = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
    video.pause();
  };

  resize();
  readScroll();
  new ResizeObserver(() => {
    resize();
    readScroll();
  }).observe(stage);
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', readScroll, { passive: true });
  n = target;
  if (n > 2.2) hydrateWall();
  frame(performance.now());
  root.classList.add('is-ready');

  let inView = true;
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView && !document.hidden) play();
    else pause();
  }).observe(root);
  document.addEventListener('visibilitychange', () => (document.hidden || !inView ? pause() : play()));
  const staticView = window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)');
  staticView.addEventListener('change', () => (staticView.matches || document.hidden || !inView ? pause() : play()));
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    pause();
    hydrateWall();
    root.classList.remove('is-ready');
  });
  play();
}
