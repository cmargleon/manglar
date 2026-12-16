# Medición y atribución de contactos

Cómo saber de dónde llega cada persona que escribe a Manglar (anuncio, búsqueda, correo o directo), por qué página entró y si nos contactó.

Hay dos piezas:

1. **Plausible** cuenta visitas y eventos (clics a WhatsApp, envíos del formulario…). Sirve para ver totales por canal y por página.
2. **Referencia de origen** (código propio, `src/scripts/origin.ts`). Viaja dentro de cada solicitud del formulario y de cada mensaje de WhatsApp, así sabes el origen de *esa* persona en concreto.

---

## 1. Objetivos que hay que dar de alta en Plausible

El sitio ya envía estos eventos, pero Plausible solo los muestra si están dados de alta como objetivos.

Pasos (una sola vez):

1. Entra a plausible.io con la cuenta del sitio y abre **agenciamanglar.mx**.
2. Ve a **Site settings** (engrane) → **Goals** → **+ Add goal**.
3. Elige **Custom event**, escribe el nombre exacto de la tabla (minúsculas y guiones bajos) y guarda.
4. Repite con cada evento.

| Evento | Cuándo se registra | Prioridad |
|---|---|---|
| `whatsapp_click` | Cualquier clic a un enlace de WhatsApp (menú, botón flotante, LIVE, planes, footer…). | Imprescindible |
| `form_diagnostico_submit` | Alguien termina el formulario de diagnóstico y lo envía. | Imprescindible |
| `form_diagnostico_success` | El servidor confirmó que recibió la solicitud. | Imprescindible |
| `form_diagnostico_error` | El envío falló (la persona ve la opción de mandarlo por WhatsApp o correo). | Recomendado |
| `email_click` | Clic a un enlace de correo sin evento propio. | Recomendado |
| `cta_live_click` | Clic a un botón de TikTok LIVE (normalmente abre WhatsApp). | Recomendado |
| `cta_diagnostico_click` | Clic a «Solicitar diagnóstico» y botones similares. | Recomendado |
| `plan_click` | Clic a un plan de marketplaces. | Recomendado |
| `cta_host_click` | Clic al botón de casting de presentadores en `/tiktok-live/` (abre WhatsApp). | Opcional |
| `related_guide_click` | Clic a una guía relacionada del blog. | Opcional |

También existen eventos de vista de página de campaña (`landing_view_tiktok_live`, `landing_view_tiktok_shop`, `landing_view_gestion_shein`, `landing_view_vender_en_shein`, `landing_view_mercado_libre`, `marketplace_view_*`). No hace falta darlos de alta: Plausible ya cuenta las visitas de cada página.

**Contactos totales** = `whatsapp_click` + `form_diagnostico_submit`. Un clic a WhatsApp no garantiza que la persona envió el mensaje; la confirmación real es el mensaje que llega con su `Ref`.

### Propiedades de los eventos

Los eventos llevan estas propiedades (ninguna contiene datos personales):

- `label`: qué botón fue (por ejemplo `boton_flotante`, `header`, `formulario`).
- `via`: en `whatsapp_click`, el evento propio del botón cuando lo tenía (por ejemplo `cta_live_click`). Un botón de LIVE que abre WhatsApp registra **los dos** eventos: `cta_live_click` y `whatsapp_click` con `via=cta_live_click`.
- `mode`: en `form_diagnostico_submit`, `endpoint` (formulario al servidor) o `whatsapp` (sin servidor configurado).
- `page_path`: página donde ocurrió.

Si en **Site settings → Custom properties** Plausible te pide dar de alta propiedades para verlas, agrega `label`, `via`, `mode` y `page_path`.

### Cómo leerlo

- **Por canal:** en el panel, haz clic en un objetivo (por ejemplo `whatsapp_click`) y mira el bloque **Top Sources** / **Campaigns**: muestra de qué fuente o campaña venían las visitas que lo cumplieron.
- **Por página de entrada:** con el mismo filtro, mira **Entry pages**.

---

## 2. Referencia de origen («Ref»)

Al entrar al sitio, el navegador guarda en `sessionStorage` (clave `manglar_origen`) el primer origen de la visita: `utm_source`, `utm_medium`, `utm_campaign`, el dominio de la página anterior y la página de entrada. Navegar dentro del sitio no lo cambia. Se borra al cerrar la pestaña. Los identificadores de anuncio (`gclid`, `fbclid`, `ttclid`) solo se usan para clasificar; su valor no se guarda.

### Dónde aparece

- **WhatsApp:** todos los enlaces a `wa.me` (botón flotante, menú, footer, botones de LIVE y planes, formulario) añaden al final del mensaje prellenado una línea como:

  ```
  Ref: G-LIVE
  ```

  La persona puede borrarla antes de enviar. Si el navegador no tiene JavaScript, el enlace funciona igual pero sin `Ref`.

- **Formulario:** el campo `pagina` de la solicitud (lo ves como «Página:» en el correo de aviso y en `solicitudes.jsonl`) queda así:

  ```
  /tiktok-live/ · Ref G-LIVE-live-ene27 · entrada /tiktok-live/ · Anuncio de Google, utm: google / cpc / live-ene27
  ```

  Si el formulario se manda por WhatsApp o correo (sin servidor o porque falló), el mensaje termina con la misma línea `Ref: …`.

### Formato

`Ref: CANAL-PÁGINA` y, si el enlace traía `utm_campaign`, `-campaña` (hasta 20 caracteres). Ejemplos: `G-LIVE`, `C-GSHEIN-pros-ene27`, `D-HOME`.

**Canal** (quién trajo a la persona):

| Código | Canal | Cómo se detecta |
|---|---|---|
| `G` | Anuncio de Google | `gclid`/`gbraid`/`wbraid` en el enlace, o `utm_source=google` con `utm_medium=cpc` (o `ppc`, `paid`, `display`…) |
| `M` | Anuncio de Meta (Facebook/Instagram) | `utm_source=meta`/`facebook`/`instagram` con `utm_medium` de pago (`paid_social`, `cpc`…) |
| `T` | Anuncio de TikTok | `ttclid`, o `utm_source=tiktok` con `utm_medium` de pago |
| `P` | Otro anuncio | `utm_medium` de pago con otra fuente |
| `C` | Correo | `utm_medium=email` (o `correo`, `newsletter`), o llegó desde Gmail/Outlook web |
| `O` | Búsqueda orgánica | Llegó desde Google, Bing, DuckDuckGo, Yahoo, Ecosia… sin marcas de anuncio |
| `S` | Redes sociales (sin pago) | Llegó desde Facebook, Instagram, TikTok, LinkedIn, X, YouTube…; o `fbclid` sin UTM de pago |
| `I` | Asistente de IA | Llegó desde ChatGPT, Perplexity, Gemini, Copilot o Claude |
| `R` | Otro sitio | Cualquier otro sitio, o UTM con un medio no reconocido |
| `D` | Directo | Sin UTM ni sitio anterior: escribió la dirección, marcador, enlace pegado en WhatsApp, app de correo de escritorio… |
| `N` | No disponible | El navegador bloqueó el almacenamiento y la persona ya venía navegando dentro del sitio |

Nota sobre Meta: `fbclid` lo agrega Facebook a *todos* los enlaces que salen de su app, no solo a los anuncios. Por eso, sin UTM de pago cuenta como `S`. Etiqueta siempre los anuncios de Meta con los enlaces de abajo.

**Página de entrada:**

| Código | Página |
|---|---|
| `HOME` | `/` |
| `LIVE` | `/tiktok-live/` |
| `TTSHOP` | `/tiktok-shop/` |
| `GSHEIN` | `/gestion-shein/` |
| `VSHEIN` | `/vender-en-shein/` |
| `MELI` | `/mercado-libre/` |
| `BLOG` | `/blog/` y cualquier artículo |
| `NOS` | `/nosotros/` |
| `OTRA` | cualquier otra |

Si agregas una página o cambias un código, actualiza `PAGE_CODES` / `CHANNEL_LABELS` en `src/scripts/origin.ts` y esta tabla.

---

## 3. Enlaces con UTM listos para copiar

Reglas para que la referencia salga limpia:

- `utm_campaign` en minúsculas, con guiones, sin acentos ni espacios, máximo 20 caracteres (por ejemplo `live-ene27`, `pros-ene27`). Cambia el sufijo de mes en cada campaña.
- Nunca pongas el nombre, correo o empresa del prospecto en un UTM.

### Google Ads (búsqueda)

En Google Ads deja **activado el etiquetado automático** (Configuración de la cuenta → Etiquetado automático): agrega `gclid` y basta para que el código salga `G`. Además, para que Plausible muestre la campaña, usa estos enlaces como URL final (o pon la parte después de `?` en **Sufijo de URL final** de cada campaña):

```
https://agenciamanglar.mx/tiktok-live/?utm_source=google&utm_medium=cpc&utm_campaign=live-ene27
https://agenciamanglar.mx/tiktok-shop/?utm_source=google&utm_medium=cpc&utm_campaign=tts-ene27
https://agenciamanglar.mx/gestion-shein/?utm_source=google&utm_medium=cpc&utm_campaign=gshein-ene27
https://agenciamanglar.mx/vender-en-shein/?utm_source=google&utm_medium=cpc&utm_campaign=vshein-ene27
https://agenciamanglar.mx/mercado-libre/?utm_source=google&utm_medium=cpc&utm_campaign=meli-ene27
```

### Meta (Facebook e Instagram)

En el anuncio, campo **Sitio web** (o **Parámetros de URL**: la parte después de `?`):

```
https://agenciamanglar.mx/tiktok-live/?utm_source=meta&utm_medium=paid_social&utm_campaign=live-ene27
https://agenciamanglar.mx/tiktok-shop/?utm_source=meta&utm_medium=paid_social&utm_campaign=tts-ene27
https://agenciamanglar.mx/gestion-shein/?utm_source=meta&utm_medium=paid_social&utm_campaign=gshein-ene27
https://agenciamanglar.mx/vender-en-shein/?utm_source=meta&utm_medium=paid_social&utm_campaign=vshein-ene27
https://agenciamanglar.mx/mercado-libre/?utm_source=meta&utm_medium=paid_social&utm_campaign=meli-ene27
```

### Correos de prospección

```
https://agenciamanglar.mx/tiktok-live/?utm_source=prospeccion&utm_medium=email&utm_campaign=pros-ene27
https://agenciamanglar.mx/tiktok-shop/?utm_source=prospeccion&utm_medium=email&utm_campaign=pros-ene27
https://agenciamanglar.mx/gestion-shein/?utm_source=prospeccion&utm_medium=email&utm_campaign=pros-ene27
https://agenciamanglar.mx/vender-en-shein/?utm_source=prospeccion&utm_medium=email&utm_campaign=pros-ene27
https://agenciamanglar.mx/mercado-libre/?utm_source=prospeccion&utm_medium=email&utm_campaign=pros-ene27
```

Si mandas varias tandas o secuencias el mismo mes, distínguelas en la campaña: `pros-ene27-a`, `pros-ene27-b`. La página ya queda en el código (`C-LIVE-pros-ene27`), así que no hace falta repetirla en la campaña.

---

## 4. Rutina sugerida

1. Cada mensaje de WhatsApp o solicitud que llegue: anota su `Ref` junto al prospecto (CRM, hoja de cálculo).
2. Cada semana: en Plausible, filtra por `whatsapp_click` y `form_diagnostico_submit` y revisa **Sources**, **Campaigns** y **Entry pages**.
3. Compara: contactos con `Ref` que empieza por `G` contra lo invertido en Google Ads; `C` contra correos enviados.
