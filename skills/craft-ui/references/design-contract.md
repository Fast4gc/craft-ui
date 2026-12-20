# The Design Contract

Write the contract after discovery and before implementation. Cite decisions from the brief, project, observed references or an explicit recommendation for an open stack. Mark gaps as `unknown` and ask only about material blockers.

Even in `discovery: lite` mode, a shortened contract and the full gate below are mandatory; only the number of evidence sources shrinks. `lite` never means "skip the contract".

## Template

For native, mobile, WebView and terminal apps, apply `references/app-styling.md`: sections become screens/panes, tokens name the toolkit theme owner, and block 8 uses actual platform sizes/scaling and verification commands instead of mandatory browser widths. Keep the same evidence gate.

```
DESIGN CONTRACT
Sources: A = <site context> · B = <request/reference> · C = <routing>

1. Product & audience: ... (A; quote)
2. Goal / primary action: ... (A+B; ONE action)
3. Structure spine (ordered):
   1) <section> — job: <question it answers> — source: <A current site / B reference / B request> — topology: <rows / grid / bento / split — from the structural reference region, product or brief> — content: <real copy/data>
   2) ...
   Cut rule: if a section has no job, no source or no content, remove it.
4. Content bank (real strings, product language):
   headlines: ... · nav: ... · CTAs: ... · features: ... · proof/prices: ... · footer: ...
5. Tokens (each with a source, never "default"):
   colors: bg __ surface __ text __ muted __ accent __ status __  (from <reference> / <site CSS>)
   type: display __ / body __ ; scale __ ; weights __
   radius: buttons __ cards __ inputs __ pills __
   space: base __ and rhythm __
   depth: elevation count __ and shadow recipe __
   motion: one moment — trigger __ property __ duration __ easing __
6. Reference roles and regions (e.g. style image / hero CTA, structure image / hero split): take from <ref> ... · take from <ref> ... · leave behind ...
   Pattern adoption ledger (see pattern-transfer.md):
   - <trait/ingredient> — adopt | adapt | drop — A evidence: ... — B evidence: ...
   Tokens (colors/type/radius/density) are portable; composition recipes are not.
7. Effects: <which effect and why> (max one hero moment)
8. Scope: <new project / existing route or layout / prototype / migration> · stack <detected or explicitly requested> · recommendation and rationale <if open> · implementation <renderer, backend, editable paths, bindings to preserve> · checks <build, critical action, 1440 / 768 / 390, focus, reduced motion>
9. Delivery: verbosity <from C> · phase owners and file boundaries · requested tools, availability and fallback · checks and next checkpoint for long sessions
10. Unknowns: resolved <how> · open questions asked <list>
```

## Hard gate

Before step 3 of `SKILL.md`, every box must be ticked:

- [ ] Each spine section has a job, a source, a layout traced to the structural reference region, product or brief and real content (no placeholder section). A row list must stay a row list; never swap it for a card grid because grids are more familiar.
- [ ] When a structural reference is assigned, the wireframe was checked against its adopted regions: same left/right split, same stacking direction, same divider treatment.
- [ ] No empty band: the wireframe has content at every vertical position; spacing comes from the reference's rhythm, not from spacer divs.
- [ ] Every token cites a source; `unknown` tokens were asked about, not guessed.
- [ ] Copy is in the product's language and contains no invented brand, logo, metric or testimonial.
- [ ] Conflicts between A, B and the reference were reported by the subagents, then resolved by the **main agent** asking the user (one consolidated message, max 3 questions), not averaged. Subagents never ask the user themselves.
- [ ] Every adopted pattern has A + B evidence in the ledger; nothing was adopted because "the reference shows it". The composition would not fit an unrelated product.
- [ ] C's verbosity and skill list are copied into block 9; no skill is run without a "why".

If any box fails, go back to the briefs or ask the user. Never "just build something reasonable".

## Keeping the contract stable

During build and verification, change the contract before changing the code when a new fact appears. If a screenshot shows an empty void or a random extra section, that is a **contract failure** — fix the spine, not the padding.
