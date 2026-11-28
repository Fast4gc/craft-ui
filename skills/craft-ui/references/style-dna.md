# Style DNA: reading a reference

Use this on every reference image before designing. Fill the template from what is visible. Mark anything you cannot see as "unknown" instead of inventing it. A DNA written from a category baseline or from an unseen link is **invalid** — it must say `Evidence: seen` and name the image it came from. This is the main defense against "feito por IA" layouts.

## Get the image and establish its role

- For an inline attachment, inspect the visible image. For a file path, open the original with an image viewer. When delegating, pass the file path or attachment only if the receiving agent can open it. Otherwise the agent with visual access supplies the observations.
- For a direct image URL, download to a unique temporary file with the available download tool, then open it with the viewer. Recognize .jpg, .jpeg, .png, .webp, .gif and .avif case-insensitively on the URL path, retaining the full query string for the download. An image response from an extensionless URL follows the same path. With a shell, an example for HTTPS is `curl --fail --location --proto '=https' --max-time 30 --max-filesize 26214400 --output "$temp_file" -- "$image_url"`, with a fresh temporary path and the supplied URL passed as data. Keep reference downloads outside the project.
- For a pin or gallery page, open the specific linked work and locate its image. A successful HTTP response, page title or thumbnail of another work cannot establish visual evidence. If downloading or viewing fails, record the source and failure, request an attachment if needed, and continue analyzing accessible references.
- Assign each image a role from the brief. “Quero essa estética” selects **style**. “Use essa estrutura” selects **structure**. A full design offered for both selects **both**. With no explicit role, use visible clues (e.g. annotated wireframe) and label the role as inferred. Resolve ambiguity if it changes the design.

## Map visible elements

Inspect the whole image first. Zoom into successive regions of tall screenshots when labels or boundaries are unclear. Keep one row per visible region in reading order:

`Region/location | visible elements | arrangement and hierarchy | decision within assigned role`

Group repeated siblings (e.g. four step cards in a row). Mark cropped regions and illegible details as partial or unknown. For annotated diagrams, associate each callout with the UI block it describes. Keep arrows, margin notes, sample prices and placeholder logos out of the product content.

For **style**, use the map to anchor visual traits to particular elements, such as the bright pill CTA on a dark hero. For **structure**, preserve section order, columns, grouping and relative emphasis. Skip color and type extraction for this role. For **both**, record the two sets of decisions separately. Apply the following fields only where relevant.

## How to look
1. First impression in one line (mood, era, density).
2. Structure: grid, columns, sidebar or none, section order, alignment. **Topology is literal**: say whether a group of items is a vertical list of rows (copy left + preview right), a side-by-side card grid, a bento, a 2-column split, etc. Do not normalize a row list into a card grid — that changes the design.
3. Surfaces and depth: flat, bordered, shadowed, glass, layered. Count how many distinct elevation levels exist.
4. Shape language: radius per element type (buttons, cards, inputs, avatars), not one global value.
5. Color: sample 4 to 6 values (background, surface, text, muted text, accent, status). Estimate hex values and say they are estimated.
6. Type: classify (grotesk, geometric, serif, mono), weights used, size contrast between headline and body, tracking. Suggest a close, freely available family.
7. Details that carry the style: icon style and stroke weight, chart style, badge shape, divider treatment, image treatment, grain or blur.
8. Motion (only if the reference is a video, GIF, or the user describes it): trigger, property, duration, easing.

## Template

```
STYLE DNA: <reference name>
Source: <attached image / file / url> · Evidence: seen | not seen
Mood: ...
Structure / topology: ... (rows, grid, bento, split — be literal)
Surfaces / depth: ...
Radius: buttons __ cards __ inputs __ pills __
Color (estimated): bg #____ surface #____ text #____ muted #____ accent #____ status #____
Type: display ____ / body ____ ; scale ____ ; weights ____
Signature details: ... (the 2-3 things that make it recognizable)
Motion: ...
Take from this reference: ...
Leave behind: ... (anything that hurts usability or is brand-specific)
```

## Multiple references
Keep a map for each source. Merge visual tokens from style sources and build the section spine from structural sources or the product brief. Where two references conflict, pick one and say which. Do not average them, since averaged styles look muddy.

## Tokens
Turn the DNA into CSS variables before writing any component: colors, radii, shadows, spacing scale, type scale, easing, durations. Components then read tokens only, so a change to the reference interpretation is a one-place edit.

Never fill a token from the genre baseline in `categories.md`. The baseline says what a screen needs to function; the DNA says what this reference actually looks like. If the DNA has `unknown` for a token, leave it unknown in the Design Contract and ask the user — do not default to a palette, radius or font that "feels right".
