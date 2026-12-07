# How the Front and Back Fit Together

## The shape of it

- **GitHub Pages is the front public face.** The public site at ctpenn.github.io is the front door. People read it and sign in FROM it.
- **Vercel is the back end, not a public site.** The network application and the graph engine live on Vercel. The Vercel URL is not a public destination.
- **Sign-in happens from the public front end.** The sign-in entry point lives on the GitHub Pages site and authenticates against the back end (Supabase Auth, through the Club CTP login).
- **Vercel serves members only.** Every route in the Vercel application checks for a valid member session. An anonymous visitor gets the login screen only — no graph, no network, no member data.
- **One login across all sites.** CTPENN uses the Club CTP login. A member joins once at Club CTP and is recognised in CTPENN with the same profile, tier, and theme.
- **Stack:** the network application on Vercel + Supabase (Postgres + Auth, row-level security) for the graph data, provided through the Club CTP back end.

## Current state

The Vercel deployments are currently locked with Vercel team SSO (team-only). That lock is a dev-time lock, not the member gate. It stays on until member auth is built. It is replaced, not removed, by the Club CTP member gate in Phase 3 of the roadmap. The Vercel URL is never opened to the public unprotected.

## Where things stand

| Item | Status |
| --- | --- |
| Alpha lander (home, /manifesto/, /intro/, /narrative-layer/, /community-builders/, /c-nodal/) | **Done** — live since Dec 1, 2026 |
| Demo graph section ("The Network Map — Demo", sample data only, clearly labeled demo) | **Done** — a demo, not the product |
| Hero node map (inline SVG concept illustration, captioned as such) | **Done** — a concept illustration |
| Degree colors as theme variables, live on the site | **Done** |
| Wall prototype with 12 fictional headshots and degree-colored rings | **Done** — prototype only, in the mockups staging area |
| Back end, accounts, live graph | **Planned** — not built |
| AI-enabled introductions | **Planned** — not built |

The graph is coming capability, not built capability. The alpha site presents it as the vision only. The back end is separate future work — it is not built as part of the alpha.
