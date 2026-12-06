# Styling apps across languages and rendering surfaces

Read this for Python, Rust, native desktop, mobile, WebView and terminal UI work. The design workflow still applies, but the rendering surface determines implementation and verification. These adaptations take precedence over web-only defaults in the other references. Read only the toolkit row relevant to the project; this is routing guidance, not a versioned API manual.

## Detect before choosing techniques

Inspect manifests, lockfiles, UI entrypoints and existing styles: `pyproject.toml`/requirements plus imports, `Cargo.toml`/`Cargo.lock`, web package manifests, `.csproj`, QML, `.ui`, `.xaml`, `.slint`, Swift/Kotlin sources or `pubspec.yaml` as applicable. Establish the toolkit and installed version, renderer, target platforms, theme owner and launch command. A Python server with a browser frontend is web UI; Rust commands behind Tauri do not make the frontend native widgets.

Preserve toolkit, business logic, event handlers, model bindings and navigation. Do not introduce a new UI framework or migrate to a WebView as a styling shortcut. If a new app has no toolkit yet, choose with the user's platform/distribution constraints; ask only when the unresolved choice materially changes delivery. For unfamiliar or version-sensitive APIs, consult official documentation matching the installed version before writing code. Do not invent methods from a similarly named toolkit.

## Toolkit routing

| Existing UI | Styling path | Important boundary |
|---|---|---|
| Python PySide/PyQt, Qt Widgets | Shared palette, fonts, layout spacing and scoped Qt style sheets where supported | QSS is not browser CSS. Check supported selectors/properties; keep focus, selection, disabled states and native behavior. |
| Qt Quick / QML (Python, C++ or Rust bindings) | Shared theme properties, reusable controls and declarative layouts | Style QML controls in QML; do not apply a Widgets QSS solution. |
| Python Tkinter / ttk | Named `ttk.Style` styles and state maps; central constants for classic Tk widgets | ttk and classic Tk have different styling paths; inspect theme/platform restrictions. Use layout managers and weights instead of fixed-position layouts. |
| Python CustomTkinter | Existing appearance mode and theme configuration with reusable component values | Preserve light/dark pairs and widget scaling; do not mix in an unrelated ttk theme. |
| Python Kivy | KV rules, shared properties and adaptive layouts | Preserve touch targets and density-independent sizing. |
| Python Streamlit / Gradio | Supported theme/configuration and component/layout APIs first | Avoid brittle generated DOM selectors. Respect reruns, session state and existing component behavior. |
| Python Flet | Framework theme and control styles | Use APIs supported by the installed Flet release, not copied Flutter/Dart APIs. |
| Python NiceGUI or other browser-backed UI | Existing theme/components plus scoped web styles | Verify the browser surface and Python callbacks together. |
| Rust egui / eframe | Shared style/visuals, spacing, text styles and reusable widget helpers | Immediate-mode redraw must not reset state or reload fonts/assets each frame. |
| Rust Iced | Existing theme and widget style mechanisms for the installed version | Preserve message/update flow; style APIs vary between versions. |
| Rust Slint | Shared theme properties, reusable `.slint` components and layout constraints | Keep Rust bindings and callbacks intact; use Slint properties rather than browser CSS. |
| Rust GTK / gtk-rs | GTK theme/style classes and supported GTK CSS | GTK CSS is not full browser CSS; preserve accessibility and platform conventions. |
| Rust Tauri / Wry, Electron or other WebViews | Style the actual web frontend using its existing stack | Verify desktop window behavior, packaged assets and bridge calls; do not change permissions or backend commands for cosmetic work. |
| Rust Ratatui / Python Textual | Terminal palette, layout constraints, widget states; Textual's own stylesheet dialect where applicable | No pixel fonts, shadows or hover-only actions. Test cell sizes, color capability and keyboard navigation. |
| Other stacks: SwiftUI/AppKit, Compose, Flutter, WPF/WinUI, Avalonia, JavaFX | Existing theme/environment, resource dictionary or component styling mechanism | Detect the actual renderer and version first. Apply the same token/state process without forcing web conventions. |

## Adapt discovery and the Design Contract

- A inspects the running app or supplied screenshots and source, not a production URL unless one exists. Keep the `SITE CONTEXT BRIEF` header for compatibility, but record UI framework/version, renderer, OS, theme files, screens, interactions and launch command. A local app does not need a public website.
- B classifies the product category plus surface (`native-desktop`, `mobile`, `webview`, `terminal`, `web`). Map reference regions to toolbars, panes, lists, editors and dialogs when those fit the real task. A landing-page hero is not a desktop window layout.
- C chooses browser, native screenshot/automation or terminal tooling for the actual renderer. Load web effects only for web surfaces. Report tool limitations without substituting a browser prototype for the app.
- Contract block 3 becomes a screen/pane/navigation spine; block 4 holds real labels and states. Block 5 names the concrete theme/resource owner. Block 8 records framework/version, OS, supported size range, scaling and input methods, plus verification commands. Do not require a 390 px window for a desktop-only product that does not support it.
- Keep the existing visual language when the request is polish. Tokens may come from the current app and user brief; do not demand an unrelated web reference. Record approximations when an effect cannot be reproduced by the toolkit.

## Implement the design in the app

Centralize semantic tokens (background, surface, text, muted, accent, status, border, spacing, typography and supported depth). Map them into the toolkit theme once and reuse them across controls. Cover default, hover where applicable, pressed, focused, selected, disabled, loading, empty and error states. Preserve contrast in existing light/dark modes.

Use layout constraints, intrinsic sizes, stretch/weight and scrolling appropriate to the framework. Keep text readable under OS scaling, localization and longer labels. Prefer standard controls with theme customization; custom painting must retain hit testing, focus, keyboard operation and accessibility semantics.

Use existing packaged fonts/icons and platform fallbacks; do not add network font/CDN requirements to an offline desktop app. Translate reference effects only when supported and useful. Functional apps and terminals may need no decorative motion; if motion is used, respect platform preferences or provide a suitable reduced-motion path. Do not block the UI loop or recreate expensive assets on redraw.

## Verify the delivered surface

Apply the shared content, fidelity and handoff criteria in `quality-bar.md`, replacing its HTML/CSS-specific checks as follows:

1. Run the project's relevant build/type checks and launch the real app using its existing environment. A successful compile does not establish visual correctness.
2. Native desktop: capture the affected windows/dialogs at the minimum supported and normal sizes, plus a larger size when resizable. Check available DPI/text scaling configurations. Mobile: check supported device sizes/orientations. Terminal: test narrow and normal row/column sizes and supported color modes. Web/WebView: use web viewport checks and also the target desktop shell when applicable.
3. Compare screenshots with adopted reference regions. Check clipped labels, scroll areas, menu/dialog placement, density and the primary action. Intentional scrollable data tables or editors are not automatically defects.
4. Exercise changed controls and critical existing actions: focus order, Enter/Space, Escape, shortcuts, selection, validation and state transitions. Verify labels/roles via the framework's accessibility facilities where available; HTML tags and ARIA are not required on native widgets. Terminal states must remain understandable without color alone.
5. Check actual rendered contrast, available light/dark modes and motion preferences. Inspect runtime logs or terminal output as appropriate, not only a browser console.
6. Report which builds and visual/interaction checks actually ran. If the platform or display is unavailable, identify the missing check explicitly; do not call the UI visually validated.
