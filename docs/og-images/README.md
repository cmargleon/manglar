# Imágenes de vista previa (og:image)

Genera `public/og/*.jpg` (1200×630) con las fotos de `src/assets/images` y las fuentes del build.
Requiere Google Chrome y haber corrido `npm run build` antes.

```bash
python3 docs/og-images/gen.py "$PWD" /tmp/og-manglar
```

Los textos y las fotos de cada página están en el diccionario `pages` de `gen.py`.
