# Tooling expert: decisions

What is already decided, and what is known and open. The expert never re-raises a **Settled** item as a finding.

Last reviewed: `0d51448a` (kindui.dev docs links, #263)

## Settled

## Known and open

- README and `homepage` link the live `https://kindui.dev/docs/charts/<page>/` layout, but this app built with `NEXT_PUBLIC_DOCS_BASE_PATH=/docs/charts` would serve `/docs/charts/docs/<page>/` (`docsRoute = "/docs"`). Align the route or basePath before this repo's site artifact is deployed to kindui.dev.
