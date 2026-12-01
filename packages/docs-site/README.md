# Oblivion docs site

Live foundations, every component (docs from `docs/skill/oblivion/components/*.md` + a live React demo), five patterns and the agent rules — built from the same tokens and React package the products use.

- `./build.sh` → static site in `site/` (needs Node and `pip install markdown`).
- Routes are hash names: `#button`, `#colour`, `#pattern-dashboard`, `#rules-for-agents-and-people`.
- Theme, brand and density switches in the top bar set `data-theme`, `data-brand`, `data-density`.
- Patterns live in `patterns.tsx`; component demos in `demos.tsx` (add one by component name).
