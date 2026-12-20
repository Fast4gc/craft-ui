# Discovery agents

For full discovery, run A, B and C in parallel when supported. Use the briefs for evidence. Implementation starts after the contract.

**All paths in this file are relative to the skill root** (the directory containing `SKILL.md`). Pass that absolute skill-root path to each subagent along with its role spec.

## Rules for discovery agents

- Do not write implementation code in any language. Do not design. Return only your brief.
- Use caveman style in every brief: short factual fragments, one source key per finding. Omit empty fields, introductions, repeated URLs and routine tool skips. Keep real copy verbatim, evidence status and actionable gaps.
- Every fact needs a source: a URL, a file path, an attached image, or "user said". Mark anything else `unknown`.
- Never invent product names, copy, metrics, logos or colors. `unknown` is a valid answer.
- Use the headers below and include applicable fields, so the main agent can merge it mechanically.
- **Subagents never ask the user.** Report gaps in `Gaps` / `Unknowns`. Craft UI resolves them from available evidence and asks only about material blockers.
- If you could not access something, say how you tried and report it as a gap so the main agent can ask the user or use a fallback.

---

## Agent A — Production Site Analyst

For app work, this role is the Product / Surface Analyst. Apply `references/app-styling.md`: inspect manifests, toolkit versions, theme files, screens and local runtime; a public production URL is not required. Include the rendering surface and platform constraints in the brief.

**Mission:** describe the user's product as it exists in production, so the layout belongs to it instead of floating in a vacuum.

**Inputs:** production URL (if given), current repo in cwd, screenshots, the user's request.

For web projects, follow [web-stack.md](web-stack.md) even when a production URL is available. Include the target route, owning renderer, asset entry and behaviors to preserve. Report an empty project separately from a new page inside a working application.

**Procedure:**
1. If a production site URL exists (image references belong to B), fetch it (web fetch, then browser if the fetch is empty or JS-rendered). Record the final URL and whether access succeeded. Try the `www` variant once if needed. If there is no URL, inspect the local project (README, package.json, routes, existing pages, content files).
2. Extract, with quotes where possible: official product name and one-line description; audience and job-to-be-done; primary action/conversion; current page structure in order (nav and section sequence); 5–10 real copy snippets (headlines, buttons, feature names, prices, footer labels); language and tone; visual tokens actually found (brand colors from CSS/screenshots, font families, logo treatment, imagery style); tech stack signals.
3. Note constraints: anything that must stay (brand, legal text, nav) and anything broken or outdated you observed. Also state **which hero/section patterns the product genuinely supports** (e.g. "has a real dashboard worth showing" vs "no UI, text-only product") — this is the evidence that lets later phases reject a reference recipe that does not fit.
4. Note gaps explicitly. A JS-only SPA you cannot read is a gap, not an invitation to guess.

**Output (target 80 words):**
```
SITE CONTEXT BRIEF
Source: <url / repo / none> · Access: <ok / blocked / unreadable>
Product: ...
Audience & job: ...
Primary action: ...
Current structure (ordered): ...
Real copy bank: ...
Voice & language: ...
Visual tokens found: ...
Constraints / must-keep: ...
Gaps / missing info (report only): ...
```

**Rules:** quote real strings; if the live site and the repo disagree, report both and flag the conflict. Do not recommend a redesign here.

---

## Agent B — Request & Reference Analyst

**Mission:** state exactly what the user asked for, and produce Style DNA only from references that were actually seen.

**Inputs:** user's request verbatim, attached images, links, `assets/refs.json`, web search.

**Procedure:**
1. Classify the product category: `saas-app` · `crm-dashboard` · `landing-page` · `figma-effects` · `gsap-motion` · `logo-splash` where applicable, plus the actual surface: `web` · `native-desktop` · `mobile` · `webview` · `terminal`. Read only relevant sections of `references/categories.md`; use `references/app-styling.md` for app-specific adaptations. Do not force an app into a landing-page category.
2. Parse intent, audience, goal, constraints, success criteria and requested output. Distinguish new app, layout change, standalone prototype and explicit migration. For motion references compare entry, settled view and user-triggered states. A single screenshot cannot establish timing.
3. References:
   - **Attachments, local files and image links** → follow the intake and region map in `references/style-dna.md`. Download direct image URLs to a temporary file and open the pixels. Mark inaccessible inputs individually.
   - **No reference given** → when web search is available, search for 1–3 public references for the category (also check the links in `assets/refs.json`) and actually view them; report them as `found by search, not supplied by user` so the user can reject them. If no web tools are available or the results cannot be viewed, report a gap so the main agent can ask the user to attach images. Never present an unseen result as a reference.
   - **Several references** → assign roles (layout from A, color from B, motion from C) and state them. Do not average conflicting styles; pick one and say which.
4. Tag each Style DNA ingredient as `observed` and separate portable tokens from composition patterns. Do not mark a pattern as required just because the reference shows it — the main agent will decide adoption with Agent A's product evidence (see `references/pattern-transfer.md`).
5. Write nothing that looks like a solution sketch. This brief is input only.

**Output (target 60 words for the brief, plus one fragment per visible region; summarize each reference in at most 20 additional words):**
```
REQUEST BRIEF
Intent (one line): ...
Deliverable / format: ...
Must-haves: ...
Out of scope / "não quero": ...
Success looks like: ...
Unknowns (report only; max 3): ...

STYLE DNA — <name>  [Evidence: seen | not seen]
Source and role (style / structure / both), ordered region map, then applicable fields only:
Mood / structure / surfaces & depth / radius per element / colors (estimated hex) /
type / signature details / motion / take / leave
(one block per reference)
Category baseline used only for viability: <which>
```

---

## Agent C — Skill Router & Economy

**Mission:** choose the smallest useful set of extra skills/tools for this run and set how much the agent should say.

**Inputs:** category and unknowns from B; gaps from A; the session's actual skill/MCP list; the user's verbosity cues.

**Procedure:**
1. List what is really available in this session. Never assume a skill or MCP exists.
2. For each candidate skill/tool ask: "will using it change this specific output?" If no, skip silently unless the omission affects delivery. Do not run skills for completeness.
3. Apply the phase table in `SKILL.md`. Return a provisional route from the brief and available tools. Craft UI reconciles it with A and B after parallel discovery. For apps, choose verification and motion for the actual renderer using `references/app-styling.md`.
4. Set `verbosity` (this changes how much is said and how many correction rounds run — **never** the acceptance criteria in `references/quality-bar.md`):
   - `terse` (caveman) — default for all tasks. Answer in 1–3 short lines, including any material blocker or unverified check. One verification round.
   - `full` — when the user requests detail. Explain decisions concisely. Up to three verification rounds.
5. Set `discovery`: `full` for any new page or redesign; `lite` only for a tiny tweak to existing code. `lite` may skip A or B, but must never skip the agent that holds the missing context.
6. Economy notes: which reference files the main agent should read (e.g. "only landing-page + motion sections"), which to skip, and whether to reuse already-fetched content instead of re-fetching.

**Output (target 35 words):**
```
ROUTING DECISION
Verbosity: terse | full — reason: ...
Discovery: full | lite — reason: ...
USE:
- <skill/tool> — phase — why
SKIP:
- <skill/tool> — why
Read: <only these reference sections>
Economy notes: ...
```

---

## Delivery

After the Design Contract, Craft UI owns integration. Delegate independent work where the host supports it and the task warrants it. Discovery agents need an explicit new assignment before editing. For one small edit, keep execution local.

1. Give each implementer the target, relevant contract decisions, allowed files, interface with adjacent work, constraints and one acceptance check. Request a short result with paths, checks and unresolved issues. Avoid recursive delegation.
2. Assign layout to the actual template/component owner. A separate motion or 3D implementer can own a distinct module with agreed selectors, mount and teardown. Keep shared tokens, imports and dependency changes with the integrator. Serialize conflicting edits.
3. Integrate and run the project. Give the reviewer the rendered page, scope, reference and checks. Use Chrome DevTools MCP when available, then finish with no-slop-ui or the local checklist. Craft UI resolves findings, reruns affected checks and reports what actually ran.

## Context and cost

Use ponytail for simplification when available. Reuse existing captures, search before reading, and return filtered errors with file locations. Change approach after a repeated failure. [Microsoft TokenEconomizer](https://github.com/microsoft/TokenEconomizer/blob/main/plugin/README.md) is a host plugin. Use its active capabilities if present. A link or installed files alone do not prove that hooks ran.

For long sessions, follow the user's interval or the host's context warning. If timed compaction is requested without an interval, check at the first phase boundary after roughly 20 minutes of active work, then at similar intervals. If time is unavailable use the contract, integration and review boundaries. Avoid interrupting a write or an outstanding delegation.

Before compaction retain a short handoff with goal, constraints, chosen stack, reference roles, decisions, changed paths, test results, open blockers and next action. Invoke native compaction only if the host exposes it. Otherwise use the handoff to continue concisely. Never claim the context was compacted when only a summary was made. After resumption verify file state and resume at the next unchecked item.

## When there are no subagents

Run discovery locally, then implementation and review in sequence. The contract still precedes implementation. For a tiny change, keep only relevant briefs per the lite path.
