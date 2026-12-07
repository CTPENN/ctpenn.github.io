# Roadmap

Phases in order. Phases are sequenced here, not dated — dates are set when each phase is ordered, not before. The back end is not built as part of the alpha, and no date is promised for it here.

## Phase 1 — Prototype to production path

**What it requires:** the faces-updated wall prototype pushed to the private mockups repo; a decision on which surface the degree-ringed wall ships on; the prototype's degree-color theming carried into the live site's variables.

**Depends on:** nothing — this is finishing work already done.

**Done looks like:** the prototype is stored in its repo, the wall design is decided, and the live site and the prototype agree on the degree colors.

## Phase 2 — Graph engine

**What it requires:** a Vercel back end powering the graphical display of 1st, 2nd, and 3rd degree connections; the Obsidian-graph-view style map of nodes across the network of ideas; real connection data replacing the demo sample.

**Depends on:** the Supabase project from the Club CTP back end.

**Done looks like:** a member sees a live graph of their real network — their 1st degree, their 2nd degree through them, their 3rd degree beyond — drawn from real connections, not sample data.

## Phase 3 — Member gate (Club CTP login)

**What it requires:** real auth through the Club CTP login; the session check on every Vercel route; anonymous visitors get the login screen only; the Vercel team SSO lock is replaced by the member gate.

**Depends on:** Phase 2, and the Club CTP auth foundation.

**Done looks like:** only logged-in members get into the network application. An anonymous visitor to the Vercel URL sees the login screen and nothing else — no graph, no names, no connections.

## Phase 4 — AI-enabled introductions

**What it requires:** the introduction engine — AI-enabled introductions between nodes, with no throttling on use.

**Depends on:** Phases 2 and 3.

**Done looks like:** the network suggests introductions that matter, members can act on them, and nothing in the system throttles how much they use it.

## Phase 5 — Scale and standards

**What it requires:** moderation tooling; professional standards for the network; the graph staying fast and readable as it grows.

**Depends on:** Phases 2–4.

**Done looks like:** the network grows without the graph turning into noise, and the professional standard of the room is kept.

## What this project does not include

- CTPENN is not a LinkedIn clone and not a dating or matchmaking site. The relationships concept lives elsewhere.
- The demo graph is not the product. The hero node map is a concept illustration. Neither is a live network.
- The back end is not built as part of the alpha, and no date is promised for it here.

## Open questions — decisions needed

1. **Graph data model** — what counts as a connection, and how are 1st, 2nd, and 3rd degree defined for real members?
2. **AI introduction rules** — what makes an introduction worth suggesting, and who controls it?
3. **Which surface the wall ships on** — where does the degree-ringed wall prototype land?
4. **When the graph goes live** — what has to be true before real members see a real graph?
5. **Calendar dates** — phases are sequenced here, not dated. Dates are set when each phase is ordered, not before.
