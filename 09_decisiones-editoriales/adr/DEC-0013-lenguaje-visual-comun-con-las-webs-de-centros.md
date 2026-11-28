---
id: DEC-0013
titulo: "Lenguaje visual común con las webs de distancias y del listado de centros"
estado: "Aceptada"
fecha: 2026-11-28
relacionadas: []
---

# DEC-0013 — Lenguaje visual común con las webs de centros

## Contexto

El Área de Tecnología Educativa publica tres webs de datos abiertos: este portal, la de
[distancias entre centros educativos](https://ateeducacion.github.io/distancias_centros_educativos_canarias/)
y el [listado de centros educativos](https://ateeducacion.github.io/listado-centros-educativos-canarias/).
Las dos últimas se rediseñaron en noviembre de 2026 con un estilo sobrio de servicio público. El portal
seguía con una identidad editorial propia: titulares en Fraunces con cursivas, numeración «§ 01»,
rótulos en monoespaciada, un código QR en la portada y trato de tú.

## Decisión

El portal adopta el lenguaje visual de las otras dos webs:

1. **Tokens y tipografía comunes.** Solo Inter, y JetBrains Mono para código, rutas y prompts. Se
   retira Fraunces. Paleta, foco y radios en `DESIGN.md` §5.
2. **Modo claro y oscuro**, con el botón en la cabecera.
3. **Cabecera y pie idénticos en las tres webs** (`DESIGN.md` §6.14 y §6.15). El menú tiene
   «Cómo funciona» y «Para desarrolladores». Las páginas secundarias empiezan con «← Volver».
4. **La herramienta, arriba.** La portada abre con la caja de pregunta, la ventana de consola con el
   texto para pegar y los botones de cada asistente de IA. Se retira el código QR.
5. **Trato de usted** en los textos del portal. El prompt que se pega en la IA no cambia.
6. **Páginas nuevas:** `como-funciona/` (fuentes, vigencia, resúmenes y límites) y `desarrolladores/`
   (uso con IA, archivos, estructura, YAML, índices y RAG). La instalación de la skill experta ofrece
   GitHub CLI, `npx skills`, Claude Code, Codex, Claude.ai (ZIP) y asistentes sin skills.

## Consecuencias

- Un cambio en la cabecera o en el pie se hace en las tres páginas de `docs/` y se avisa a las otras dos webs.
- `pages.yml` publica `skill.zip` con la carpeta de la skill pública.
- Las URLs públicas existentes no cambian. Se añaden `como-funciona/` y `desarrolladores/`.
- El aviso de que el resumen no sustituye la fuente oficial (R2) sigue visible en la portada y en el pie.
