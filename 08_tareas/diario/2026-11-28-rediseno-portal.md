# Rediseño del portal — 2026-11-28

Se aplica [DEC-0013](../../09_decisiones-editoriales/adr/DEC-0013-lenguaje-visual-comun-con-las-webs-de-centros.md): el portal de `docs/` adopta el lenguaje visual de las webs de distancias y del listado de centros, con la misma cabecera y el mismo pie.

- Portada: la caja de pregunta, la ventana de consola con el texto para pegar y los botones de cada asistente de IA, con sus iconos, pasan arriba. Se retiran Fraunces y el código QR.
- Páginas nuevas: `docs/como-funciona/` y `docs/desarrolladores/`.
- La skill experta se puede instalar con GitHub CLI, `npx skills`, Claude Code, Codex, Claude.ai (ZIP) o como instrucciones en otros asistentes. `pages.yml` genera `skill.zip`.
- Se actualizan `DESIGN.md` §5, §6.14 y §6.15 y la skill `publicacion-portal`.
- `docs/assets/css/site.css` y `docs/assets/js/site.js`, que ya no cargaba ninguna página, se reescriben para el portal nuevo.

No cambia ningún dato normativo. Las cifras de la portada se leen de `datos/inventario.json` y la fecha, del último commit. El aviso de que el resumen no sustituye la fuente oficial sigue visible.

## Comprobaciones de cierre

- Revisión en navegador a 1280 px y a 320 px, en modo claro y oscuro: sin errores de consola ni desbordamiento horizontal.
- `python3 11_calidad/validar_corpus.py`: 0 errores.
