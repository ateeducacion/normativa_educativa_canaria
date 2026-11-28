# Instalación de la skill pública — 2026-11-28

Se simplifica la instalación de la skill pública. Fuentes consultadas el 2026-11-28: [especificación de Agent Skills](https://agentskills.io/specification), [Agent Plugins 1.0](https://agent-plugins.org/specification), [plugins de agente de VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins), [marketplaces de Claude Code](https://code.claude.com/docs/en/plugin-marketplaces), [ayuda de Gemini sobre skills](https://support.google.com/gemini/answer/18977944), [`gh skill install`](https://cli.github.com/manual/gh_skill_install) y [`vercel-labs/skills`](https://github.com/vercel-labs/skills).

- La skill pasa de `experto-normativa-educativa-canaria` a `normativa-educativa-canaria`, el nombre del repositorio. Agent Skills no admite guiones bajos, así que se usan guiones. Carpeta: `skills/normativa-educativa-canaria/`. Versión 1.4.0, con `license: CC0-1.0`. Las URLs públicas `SKILL.md`, `skill.md` y `skill.zip` no cambian.
- El repositorio se publica también como plugin: `plugin.json` en la raíz (Agent Plugins 1.0, que reconoce VS Code) y `.claude-plugin/plugin.json` más `.claude-plugin/marketplace.json` (marketplace `ateeducacion` de Claude Code). El icono `.claude-plugin/icon.png` sale del logotipo de ATE.
- Portal (`docs/index.html` y `docs/desarrolladores/`): pestañas nuevas por orden de facilidad: Claude, Gemini (importa `SKILL.md`), VS Code (botón de instalación), Claude Code (`/plugin install`), Codex (`npx skills … -a codex`), GitHub CLI, npx skills y ChatGPT. La copia a mano con `curl` queda en un desplegable. Cada pestaña tiene enlace propio (`#tab-gemini`).
- `README.md` incluye la tabla de instalación. `AGENTS.md`, `llms.txt`, `docs/README.md`, `pages.yml` y la skill `publicacion-portal` usan la ruta nueva.
- `validar_corpus.py` añade la comprobación `SKILL-PUBLICA`: reglas de nombre y descripción de Agent Skills, y el mismo nombre y versión en la skill y en los dos `plugin.json`. `validar-corpus.yml` se lanza también con cambios en `skills/`, `plugin.json` y `.claude-plugin/`.

No cambia ningún dato normativo.

[PENDIENTE] Probar el botón de VS Code y la instalación desde GitHub con `/plugin install` cuando el cambio esté en `main`. En local, el marketplace se probó con `claude plugin validate .` y con una instalación en un perfil aislado.

## Comprobaciones de cierre

- Revisión en navegador a 1280 px y a 320 px: sin errores de consola ni desbordamiento horizontal.
- `python3 11_calidad/validar_corpus.py`: 0 errores.
