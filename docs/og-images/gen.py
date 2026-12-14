import sys,os,subprocess,html
P,S=sys.argv[1],sys.argv[2]
IMG=f"file://{P}/src/assets/images/"; F=f"file://{P}/dist/_astro/fonts/"
pages={
 'inicio':dict(h="Tu TikTok LIVE, con presentador incluido.",a="Y tu catálogo en marketplaces, operado por nosotros.",f="Presentador · Guion · Operación · Fotografía con IA",pills=["TikTok LIVE","SHEIN","Mercado Libre","TikTok Shop"],imgs=["manglar-live-presentadora","manglar-galeria-sueter-negro-mujer"]),
 'tiktok-live':dict(h="Vendemos tus productos en TikTok LIVE.",a="Tú solo envías el producto.",f="Estudio · Presentador · Guion · Análisis",pills=["TikTok LIVE","Presentador incluido"],imgs=["manglar-live-presentadora","manglar-labial-tiktok-live"]),
 'gestion-shein':dict(h="¿Ya vendes en SHEIN?",a="Delega fotos, fichas y publicación de tu catálogo.",f="Fotografía con IA · Fichas · Publicación · Mantenimiento",pills=["SHEIN México","Diagnóstico sin costo"],imgs=["manglar-vestido-cruzado-shein-champan","manglar-vestido-cruzado-shein-esmeralda"]),
 'vender-en-shein':dict(h="Empieza a vender en SHEIN México.",a="Preparamos tu catálogo y operamos tu arranque.",f="Revisión de catálogo · Imágenes · Fichas · Publicación",pills=["SHEIN México","Diagnóstico sin costo"],imgs=["manglar-sueter-basico-shein-crema","manglar-sueter-basico-shein-oliva"]),
 'mercado-libre':dict(h="Tu catálogo en Mercado Libre, en orden.",a="Fotos y fichas con las reglas de cada categoría.",f="Atributos · Variantes · Imágenes · Publicación",pills=["Mercado Libre México","Diagnóstico sin costo"],imgs=["manglar-audifonos-ml-fondo-blanco","manglar-audifonos-ml-calle"]),
 'tiktok-shop':dict(h="Tu catálogo listo para TikTok Shop.",a="Fichas claras e imágenes consistentes.",f="Fotografía con IA · Fichas · Publicación · Tienda",pills=["TikTok Shop México","Diagnóstico sin costo"],imgs=["manglar-sueter-basico-tiktok-azul","manglar-termo-tiktok-1"]),
}
only=sys.argv[3:] or pages
for k in only:
    p=pages[k]
    doc=f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:J;src:url("{F}ef68fa67170f7655.woff2");font-weight:500 800}}
@font-face{{font-family:M;src:url("{F}542094a31e9ddf9a.woff2");font-weight:400 700}}
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;overflow:hidden;background:#0e0e10;color:#f5f5f6;font-family:J,sans-serif;position:relative}}
body::before{{content:"";position:absolute;inset:0;background:radial-gradient(700px 420px at 100% 0,#e8004838,transparent 70%)}}
.t{{position:absolute;left:80px;top:72px;width:640px;height:486px;display:flex;flex-direction:column}}
.logo{{display:flex;align-items:center;gap:16px;font-weight:700;font-size:28px;letter-spacing:-.01em}}
h1{{margin-top:54px;font-weight:700;font-size:56px;line-height:1.08;letter-spacing:-.025em;text-wrap:balance}}
.a{{margin-top:18px;font-weight:700;font-size:34px;line-height:1.18;letter-spacing:-.02em;color:#ff8c95;text-wrap:balance}}
.f{{margin-top:auto;font-family:M,sans-serif;font-size:21px;color:#b9b9c0}}
.p{{margin-top:18px;display:flex;gap:12px}}
.p span{{padding:9px 20px;border:1px solid #ffffff38;border-radius:99px;font-weight:700;font-size:19px}}
.ph{{position:absolute;border-radius:6px;overflow:hidden;border:1px solid #ffffff2e;background:#151518}}
.ph img{{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 20%}}
.p1{{left:770px;top:56px;width:240px;height:400px}}
.p2{{left:920px;top:214px;width:216px;height:360px}}
</style>
<div class="t"><div class="logo"><svg width="56" height="56" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#e80048"/><path d="M9 22V10.5l7 7 7-7V22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Agencia Manglar</div>
<h1>{html.escape(p["h"])}</h1><p class="a">{html.escape(p["a"])}</p>
<p class="f">{html.escape(p["f"])}</p><div class="p">{"".join(f"<span>{html.escape(x)}</span>" for x in p["pills"])}</div></div>
<div class="ph p1"><img src="{IMG}{p["imgs"][0]}.webp"></div><div class="ph p2"><img src="{IMG}{p["imgs"][1]}.webp"></div>'''
    hp=f"{S}/{k}.html"; open(hp,'w').write(doc)
    png=f"{S}/{k}.png"
    subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1","--window-size=1200,630",f"--user-data-dir={S}/profile","--allow-file-access-from-files","--virtual-time-budget=4000",f"--screenshot={png}",f"file://{hp}"],capture_output=True,timeout=90)
    out=f"{P}/public/og/{k}.jpg"
    subprocess.run(["sips","-s","format","jpeg","-s","formatOptions","86",png,"--out",out],capture_output=True)
    print(k, os.path.getsize(out)//1024,'kB')
