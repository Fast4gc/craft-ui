---
name: craft-ui
license: MIT
description: "Orchestrate UI design, implementation, animation and visual review from product context and references. Use for 'só atualizar o layout', 'estilizar meu app', 'no estilo dessa referência', landing pages, dashboards and motion. Recommend a stack for new web projects and preserve existing frameworks such as Laravel/PHP, Vue and React for layout edits. Covers desktop, mobile and terminal UI including Python and Rust. Excludes backend-only changes."
---

# Craft UI

Reference image in, working layout out — **but only after the product and the request are understood.**

The failure this skill exists to prevent: a plausible-looking page made of random sections, placeholder copy, default gradients and empty bands. It happens when an agent designs from genre habits instead of evidence. Here every structural and visual decision must trace back to one of three sources: the **live product**, the **user's brief**, or a **reference actually seen**. If a source is missing, gather it or ask for it. Never fill the gap with a default.

## Non-negotiable rules

1. **No code before the Design Contract** (step 2). No exception for "quick" pages: `discovery: lite` shortens the contract, it does not remove it. Economy is handled by the router, not by skipping context.
2. **Evidence over defaults.** Every token, section and copy line cites where it came from. "Typical for landing pages" is not a source.
3. **Structure is a spine, not a buffet.** Sections exist only if they answer a visitor question or a goal from the brief. See `references/anti-ai-slop.md`.
4. **Real content.** Product name, labels, data and language come from the site/brief. No lorem, no fake logos, no invented metrics, no "Seu produto aqui" unless the user approved a placeholder.
5. **Reply in the user's language** and build the UI in the product's language (a pt-BR product gets pt-BR copy).
6. **One memorable motion**, not a fade-up on every section.
7. **Tokens before components.** Centralize colors, radii, type, spacing, shadows and easing in the framework's theme/resource system. Use CSS variables for web surfaces; native widgets consume native theme values. Do not assume CSS exists.
8. **Economy is a decision.** The router sets verbosity and which skills run. Read only the reference sections that apply.
9. **Professional quality bar.** `references/quality-bar.md` is the definition of done — content, visual fidelity, responsive, WCAG AA, performance and handoff. `terse` checks it silently; it is never skipped.

## Workflow

### 0. Triage (main agent, seconds)
- Capture the user's request **verbatim**; note any URL, attachment, "não quero" constraint and verbosity cues ("só o código", "rápido", "me explica").
- Check what is available: subagent/Task tool, browser or web fetch, local repo, skills/MCP list.
- For web work, classify scope before selecting tools. Read [web stack decisions](references/web-stack.md). **Existing layout or new route in an existing app:** follow its renderer and backend, including Laravel/PHP. **New project with an open stack:** tell the user when you recommend Vue + Express and why. Respect explicit React or other stack choices. A recommendation does not authorize a migration.
- Detect language, UI framework and version, rendering surface (web, native, WebView or terminal), target OS and existing theme from manifests and entrypoints. For Python, Rust, desktop, mobile or terminal apps, read `references/app-styling.md` before discovery; it adapts the web-oriented workflow and checks below. Language alone does not identify the UI toolkit.
- If the request is a tiny tweak to an existing file (one color, one spacing value), tell the router — it may set `discovery: lite`. A new page or a redesign always gets `discovery: full`.
- If the user says the existing layout is "amador", "precisa melhorar", "conserta essa landing" or points to a live site with code, read `references/polish-existing-site.md` and follow that path: additive polish of the real codebase, not a rebuild. Run `git status` before touching files.

### 1. Three discovery agents (run in parallel)
For full discovery, use the available subagent tool to run A, B and C in parallel. Without delegation, run the passes locally. For a tiny edit, use the lite path in `references/agents.md` and keep only the passes needed. **Discovery agents do not write code.**

| Agent | Mission | Feeds the contract with |
|---|---|---|
| **A — Product / Surface Analyst** | Understand the existing site or app: product, audience, real copy, screens, brand tokens, UI framework and platform constraints. | SITE CONTEXT BRIEF |
| **B — Request & Reference Analyst** | Decode the actual request and extract Style DNA only from references really seen; search for references when none were given. | REQUEST BRIEF + STYLE DNA |
| **C — Skill Router / Economy** | Pick the minimum set of extra skills/tools for this run and set verbosity. | ROUTING DECISION |

Use `references/agents.md` for roles, budgets, handoffs and context management. Pass the skill root, role, relevant verbatim instructions and only the evidence each agent needs. Craft UI owns all decisions and reconciles the briefs. Keep discovery read-only.

For each image, Agent B opens the attachment or downloads and views the direct link, assigns its role and maps visible elements by region using `references/style-dna.md`. Carry those source roles into the contract and visual verification. Also read `references/pattern-transfer.md`. Style tokens travel; composition recipes do not. Never adopt a hero or section pattern from the reference alone — it must be justified by the product (A) and the request (B).

For a landing page referencing Hyperiux Vault, InkPay, Ethiack or a similar interactive, high-contrast product showcase, give Agent B [the three reference studies](references/interactive-landings.md). Use only the relevant observations. The studies are optional style directions for that brief.

For Premotio or an animated project gallery, use the [motion study](references/motion-and-effects.md#premotio). Inspect entry, settled layout, scroll and mobile separately. Treat “como no HostCache” as an orchestration request when the user cites its workflow. Use its visuals only if requested and available.

### 2. Design Contract — hard gate
Read `references/design-contract.md`. Merge A + B + C into one contract. Then check:
- [ ] Structure spine is ordered; each section has a job, a source, a layout traced to the structural reference, product or brief and real content; there is no empty band.
- [ ] Every token and copy line cites a source; unknowns are marked, not invented.
- [ ] Conflicts between agents/site/reference were resolved by asking the user **one consolidated question** (max 3 items), not by guessing.
- [ ] Verbosity and skill list come from C; no skill is run "just because it exists".
- [ ] Pattern adoption ledger exists: every `adopt`/`adapt`/`drop` cites A and B; no hero/section recipe came from the reference alone (see `references/pattern-transfer.md`).
- [ ] The composition would not be plausible for an unrelated product in a different field. Tokens are portable; the hero recipe is not.

Discovery agents report gaps to Craft UI. Resolve them from the project and brief first. Ask one consolidated question (max 3 items) only for material unknowns or conflicts that block the contract. An open technology choice for a new project can be resolved by the recommendation above.

### 3. Plan
Compact plan: tokens, ASCII wireframe of the spine, real copy/data bank, and the one motion moment with its trigger and reason. Compare against the reference and the site brief; anything that is a default rather than something observed gets revised or dropped.

### 4. Build
- **Craft UI coordinates delivery.** After the contract, delegate independent implementation and review work using [the handoff rules](references/agents.md#delivery). Own integration, shared files and final verification. Keep a single owner for small changes.
- Preserve the project's UI framework, architecture and bindings. A self-contained HTML file is the fallback only for a standalone web deliverable with no existing stack. For other surfaces, use `references/app-styling.md`; never replace a Python/Rust app with an HTML mockup unless requested.
- Web motion recipes: `references/motion-and-effects.md`. Use GSAP only when the web surface needs it; use toolkit animation APIs for native apps and omit decorative motion when inappropriate.
- Keep code lean: no library or abstraction the layout does not need.
- Web: responsive at 1440 / 768 / 390 with visible focus and reduced motion. Other surfaces: supported window sizes, DPI/text scaling, keyboard focus and platform motion preferences per `references/app-styling.md`.
- Re-read `references/anti-ai-slop.md` while building — especially the empty-band and section-buffet rows.

### 5. Verify visually
Render the actual app and compare with the reference and product brief. Use `references/quality-bar.md` for web surfaces and its platform adaptation in `references/app-styling.md` for native/mobile/terminal surfaces. Browser screenshots do not validate a native app. Check hierarchy, spacing, density, states, keyboard access and runtime errors. Correction rounds: 1 when verbosity is `terse`, up to 3 when `full`; fix the largest visible difference first and report any checks that could not run.

### 6. Reply
Default to `terse` (caveman) for progress, agent briefs and handoff. Use concrete verbs and short factual fragments in the user's language. Final: 1–3 lines, aim for 35 words. Give the deliverable, decisive evidence, actual check result and any blocker. Skip preambles, repeated plans and tool inventories. Keep UI copy natural and requested artifacts complete. Use `full` when the user asks for detail. Example: “Hero atualizado. Estrutura do wireframe, contraste do pin. Validado em 390, 768 e 1440 px.”

## Using other skills

Agent C checks availability and proposes the following route. Honor explicitly requested tools where applicable, and use the fallback if one is missing. Report material substitutions once. Never describe a recommendation or fallback as a tool run.

| Phase | If C says use | Fallback |
|---|---|---|
| Throughout | **ponytail** for minimal code and dependencies. Use [TokenEconomizer](https://github.com/microsoft/TokenEconomizer) when active in the host | Reuse evidence, narrow tool output and checkpoint per `references/agents.md` |
| Direction | **Impeccable** context once, then shape new work or refine the existing UI within scope | Contract and step 3 plan |
| Motion | **GSAP** for requested web animations or coordinated sequences, **ScrollTrigger** for scroll-linked progress. **emil-design-eng** for fine tuning | Project-native transitions or CSS per `references/motion-and-effects.md` |
| 3D | **img2threejs** for a meaningful object with usable reference imagery. Flag unseen geometry as approximate | Existing model, CSS perspective for planar media, or an accessible static view |
| Browser | **Chrome DevTools MCP** before and after edits, including screenshots, console, failed requests and motion | Available browser automation such as Playwright with Edge. State any checks that remain unavailable |
| Final review | **Impeccable** polish as needed, then **no-slop-ui** against rendered work. Fix findings and rerun affected checks | `references/anti-ai-slop.md` and `references/quality-bar.md` |

Only call a skill when its phase applies. A static landing page does not need img2threejs.

## Originality and safety
- Recreate patterns, not assets. Never reuse a reference's logo, illustrations, brand name or exact copy. Use the user's brand and real content from A/B.
- Many pins link to commercial UI kits. Match style and structure only.
- A reference's look is a starting point. If it hurts usability (low contrast, tiny type), keep the mood, fix the problem, and say so.

## Files
- `references/agents.md` — the three discovery agents, schemas and budgets.
- `references/app-styling.md` — framework detection, Python/Rust and other app themes, native/WebView/terminal adaptations and verification.
- `references/design-contract.md` — merge template and hard gate.
- `references/anti-ai-slop.md` — symptoms and fixes for generic, stacked, empty layouts.
- `references/quality-bar.md` — professional definition of done and verification protocol.
- `references/pattern-transfer.md` — stops reference images from transplanting the same hero recipe into unrelated products.
- `references/polish-existing-site.md` — additive workflow when the task is to elevate an existing production layout.
- `references/categories.md` — genre baselines (minimum viability, not section menus).
- `references/style-dna.md` — reference reading template; requires evidence.
- `references/motion-and-effects.md` — CSS effects and GSAP recipes.
- `assets/refs.json` — known reference links (still require viewing).
