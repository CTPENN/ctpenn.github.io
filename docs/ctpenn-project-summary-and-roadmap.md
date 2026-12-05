# CTPENN — Project Summary and Development Roadmap

**Status: Alpha live. The lander is real; the network is not built yet. Nothing below marked Planned exists, and none of it is presented as built or shipped.**

Public site: https://ctpenn.github.io/
Contact: info@ctp-energy.com

---

## 1. What CTPENN is

CTPENN is CTP Energy Nexus Networking — visual nodal networking for higher minds.

- **Networking, but not the lazy human social networking of LinkedIn and other sites.** CTPENN is impact and future focused — about moving consciousness and civilization forward, and connecting with like minds focused on the future.
- **The differentiator is information science and information nodal thinking.** The human is an information node; connecting to others in life and business is nodes connecting to nodes.
- **The graph is the product.** A graphical display of 1st, 2nd, and 3rd degree connections, in the style of the Obsidian graph view, where nodes map across the network of ideas.
- **AI-enabled introductions, no throttling.** The network introduces people to each other, and does not throttle how much they can use it.
- **Purely professional.** CTPENN is distinct from relationships and twin-flame matchmaking — that is a different concept, and it does not live here.

## 2. Who it is for

LinkedIn-style professionals and builders interested in advanced conscious networking — people who want to find the minds working on the future, not collect contacts. The tagline is the filter: "Where higher advanced CTP minds meet — information-based nodal networking."

## 3. Theme

Midnight black + #F0A75E orange — the 180-degree complement of the CTPETEAMS blue (#5ED0F0). Degree colors are theme variables: 1st degree green (#2e7d32), 2nd degree orange (#e67e00), 3rd degree purple (#8e24aa), each with background and text tints.

## 4. Where things stand — honest status

| Item | Status |
| --- | --- |
| Alpha lander (home, /manifesto/, /intro/, /narrative-layer/, /community-builders/, /c-nodal/) | **Done** — live since Dec 1, 2026 |
| Demo graph section ("The Network Map — Demo", sample data only, clearly labeled demo) | **Done** — a demo, not the product |
| Hero node map (inline SVG concept illustration, captioned as such) | **Done** — a concept illustration |
| Degree colors as theme variables, live on the site | **Done** |
| Wall prototype with 12 fictional headshots and degree-colored rings | **Done** — prototype only, in the mockups staging area |
| Back end, accounts, live graph | **Planned** — not built |
| AI-enabled introductions | **Planned** — not built |
| Push of the faces-updated prototype to the private mockups repo | **Owed** — prototype is local and on Vercel test deploys only |

The graph is coming capability, not built capability. The alpha site presents it as the vision only. The back end is separate future work — it is not built as part of the alpha.

The LinkedIn group exists but was removed from the site — no group mention on the site.

---

## 5. Architecture — how the front and the back fit together

- **GitHub Pages is the front public face.** The public site at ctpenn.github.io is the front door. People read it and sign in FROM it.
- **Vercel is the back end, not a public site.** The network application and the graph engine live on Vercel. The Vercel URL is not a public destination.
- **Sign-in happens from the public front end.** The sign-in entry point lives on the GitHub Pages site and authenticates against the back end (Supabase Auth, through the Club CTP login).
- **Vercel serves members only.** Every route in the Vercel application checks for a valid member session. An anonymous visitor gets the login screen only — no graph, no network, no member data.
- **Current state: Vercel team SSO is a dev-time lock, not the member gate.** The Vercel deployments are currently locked with Vercel team SSO (team-only). That lock stays on until member auth is built. It is replaced, not removed, by the Club CTP member gate in Phase 3 below. The Vercel URL is never opened to the public unprotected.
- **One login across all sites.** CTPENN uses the Club CTP login. A member joins once at Club CTP and is recognised in CTPENN with the same profile, tier, and theme.
- **Stack:** the network application on Vercel + Supabase (Postgres + Auth, row-level security) for the graph data, provided through the Club CTP back end.

## 6. Roadmap — phases in order

### Phase 1 — Prototype to production path

**What it requires:** the faces-updated wall prototype pushed to the private mockups repo; a decision on which surface the degree-ringed wall ships on; the prototype's degree-color theming carried into the live site's variables.

**Depends on:** nothing — this is finishing work already done.

**Done looks like:** the prototype is stored in its repo, the wall design is decided, and the live site and the prototype agree on the degree colors.

### Phase 2 — Graph engine

**What it requires:** a Vercel back end powering the graphical display of 1st, 2nd, and 3rd degree connections; the Obsidian-graph-view style map of nodes across the network of ideas; real connection data replacing the demo sample.

**Depends on:** the Supabase project from the Club CTP back end.

**Done looks like:** a member sees a live graph of their real network — their 1st degree, their 2nd degree through them, their 3rd degree beyond — drawn from real connections, not sample data.

### Phase 3 — Member gate (Club CTP login)

**What it requires:** real auth through the Club CTP login; the session check on every Vercel route; anonymous visitors get the login screen only; the Vercel team SSO lock is replaced by the member gate.

**Depends on:** Phase 2, and the Club CTP auth foundation.

**Done looks like:** only logged-in members get into the network application. An anonymous visitor to the Vercel URL sees the login screen and nothing else — no graph, no names, no connections.

### Phase 4 — AI-enabled introductions

**What it requires:** the introduction engine — AI-enabled introductions between nodes, with no throttling on use.

**Depends on:** Phases 2 and 3.

**Done looks like:** the network suggests introductions that matter, members can act on them, and nothing in the system throttles how much they use it.

### Phase 5 — Scale and standards

**What it requires:** moderation tooling; professional standards for the network; the graph staying fast and readable as it grows.

**Depends on:** Phases 2–4.

**Done looks like:** the network grows without the graph turning into noise, and the professional standard of the room is kept.

## 7. What this project does not include

- CTPENN is not a LinkedIn clone and not a dating or matchmaking site. The relationships concept lives elsewhere.
- The demo graph is not the product. The hero node map is a concept illustration. Neither is a live network.
- The back end is not built as part of the alpha, and no date is promised for it here.

## 8. Branding

The corporate mark is the circular CTP Energy logo — the LENS logo: a black disc/lens with C at top, T bottom left, P bottom right, ENERGY across the middle, in an alien-encounters-style font. It conveys the entire science — the C, T and P and the physical energy; the disc below is the atom in the outer electron shell, and also the craft in the field that emanates from the craft itself. The logo is both the craft and CTP Energy itself.

It is the CTP Energy logo, NOT the CTP-EOS logo — CTP-EOS is the triangular logo with the letters. Never present the lens logo as the CTP-EOS logo.

File: `~/workspace/ctpverse-dashboard/artwork/ctp-energy-logo.jpg` (640×640).

## 9. Open questions — decisions needed

1. **Graph data model** — what counts as a connection, and how are 1st, 2nd, and 3rd degree defined for real members?
2. **AI introduction rules** — what makes an introduction worth suggesting, and who controls it?
3. **Which surface the wall ships on** — where does the degree-ringed wall prototype land?
4. **When the graph goes live** — what has to be true before real members see a real graph?
5. **Calendar dates** — phases are sequenced here, not dated. Dates are set when each phase is ordered, not before.
