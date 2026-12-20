# Choosing a web stack

Use scope first, then inspect the route that actually renders the screen. A root package.json may only supply a build tool. A reference site's implementation says nothing about the target stack.

## Resolve the request

| Request | Decision |
| --- | --- |
| “Só atualize o layout”, polish, redesign, or a new screen inside an application | Keep its existing renderer, backend, routes, package manager and design system. A redesign may replace the visual language within the brief. No framework migration follows from it. |
| New project with explicit React, Vue, Laravel, another language or hosting constraint | Follow that choice. Choose only the unspecified layers. Reuse an existing API. |
| New web project with open stack | Recommend **Vue + Express** in one sentence before building. Explain Vue's role in the UI and what the Express API would do for this product. Use Vue with the appropriate build tool for a component-based app. Add Express only for actual server responsibilities within scope. |
| Static page, prototype, or single-file deliverable | Honor the requested format. For an open choice, mention Vue + Express as an option for future server-backed features and keep the current build static. |
| Explicit migration | Separate migration work from styling. Identify the source and destination, exact routes and integrations to maintain. Resolve conflicting requirements before changing the stack. |

Offer React or another alternative when the team, deployment environment or existing components justify it. For example, “Recomendo Vue para o calendário interativo e Express para consultar horários e salvar reservas. Se quiser reaproveitar os componentes React da equipe, podemos manter React com a mesma API.” For a layout edit, “A tela usa Blade e Livewire. Vou ajustar a marcação e os estilos mantendo as ações atuais.”

## Trace the target before editing

Inspect project instructions and manifests, lockfiles, the requested route, the component or template it renders, the asset entrypoint and existing tests. Follow imports until the owner of the visible element is clear. Record the exact edit boundary in the contract. Capture the original state and exercise its main action before changing it when feasible.

### Laravel / PHP

- Check `composer.json`, routes, the relevant controller or component and the returned view. Trace `view(...)` to Blade, Livewire to its template, or `Inertia::render(...)` to its resolved Vue or React page. Check for mixed renderers per route.
- For Blade, reuse layouts, components, slots, sections and the existing asset pipeline (Vite, Mix or plain assets). Retain `@csrf`, `@method`, named routes, input names, old values, validation messages, translations and permission checks.
- For Livewire, retain component roots, keys, bindings and events. For Inertia, preserve page props, links, form helpers and navigation state. Reinitialize motion only where the actual lifecycle requires it.
- Keep business logic, authentication, migrations and APIs outside a layout-only diff. A visual request for a PHP site does not warrant a separate Node server.

### Other renderers

For Vue or React, follow the router to the real component, reuse its stores, props, events and loading/error states, and respect existing server/client boundaries. Apply the same trace to server templates such as Twig, Django or Rails. When given only a production URL, distinguish observed UI from unverified implementation details. Request source access if actual in-project editing depends on it.

### Acceptance

Run project-provided build and relevant tests. Exercise at least one real path affected by the change, including validation or empty states where applicable. Compare before/after rendering, keyboard operation, navigation and console. Review the diff for unintended changes to data contracts, dependencies or backend behavior. When a runtime is unavailable, report what could only be checked statically.
