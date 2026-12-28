# Kind UI

Composable, interactive charts for React and Next.js. Designed for builders and AI agents.

[Documentation](https://kindui.dev/docs/charts/) · [npm package](https://www.npmjs.com/package/@kind-ui/charts)

[![npm version](https://img.shields.io/npm/v/@kind-ui/charts)](https://www.npmjs.com/package/@kind-ui/charts)
[![CI](https://github.com/kind-ui/charts/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/kind-ui/charts/actions/workflows/ci.yml)
[![Docs](https://github.com/kind-ui/charts/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/kind-ui/charts/actions/workflows/docs.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-5865F2)](https://deepwiki.com/kind-ui/charts)

[Get started](#get-started) · [Explore charts](#explore-charts) · [AI agents](#ai-agents) · [Contribute](#contribute)

Kind UI Charts (`@kind-ui/charts`) is an open-source data visualization library with typed, composable components. Start with a complete example, then adapt your data, styling and interactions.

- **Compose your chart:** control axes, series, tooltips and legends through public TypeScript APIs
- **Shape the experience:** customize colors, materials, animation, loading states and visibility
- **Build accessibly:** use named charts, keyboard interactions and complete data alternatives

## Get started

Install the package:

```sh
npm install @kind-ui/charts
```

Kind UI uses Tailwind CSS v4. In your Tailwind entry CSS, scan the installed package (paths are relative to the CSS file):

```css
/* src/app.css or app/globals.css */
@import "tailwindcss";
@source "../node_modules/@kind-ui/charts/dist";
```

Import the components you need:

```tsx
import { LineChart } from "@kind-ui/charts";
```

Each chart takes `config`, an accessible name and explicit children such as `LineChart.XAxis`, `LineChart.Series` and `LineChart.Tooltip`. Add only the parts you need.

Build that CSS with your Tailwind v4 Vite or PostCSS integration and import it at your application entry. In Next.js, import your CSS in the root layout and render interactive charts in a client component. The [installation guide](https://kindui.dev/docs/charts/) includes build configuration and required peer dependencies.

Copy a [complete line chart example](https://kindui.dev/docs/charts/components/line/), including its data and explicit chart parts. Examples render only the graph; your application owns any accessible data alternative. The [package reference](packages/charts/README.md) covers API defaults and limits.

## Explore charts

Browse 14 chart families, with complete examples and code in the documentation:

| Use case | Chart guides |
| --- | --- |
| Trends and comparisons | [Line](https://kindui.dev/docs/charts/components/line/) · [Area](https://kindui.dev/docs/charts/components/area/) · [Bar](https://kindui.dev/docs/charts/components/bar/) · [Combo](https://kindui.dev/docs/charts/components/combo/) |
| Price intervals | [Candlestick](https://kindui.dev/docs/charts/components/candlestick/) |
| Parts and progress | [Pie / Donut](https://kindui.dev/docs/charts/components/pie/) · [Radar](https://kindui.dev/docs/charts/components/radar/) · [Radial / Activity rings](https://kindui.dev/docs/charts/components/radial/) |
| Relationships and distributions | [Scatter / Bubble](https://kindui.dev/docs/charts/components/scatter/) · [Heatmap](https://kindui.dev/docs/charts/components/heatmap/) · [Histogram](https://kindui.dev/docs/charts/components/histogram/) · [Box plot](https://kindui.dev/docs/charts/components/box-plot/) |
| Flow and change | [Sankey](https://kindui.dev/docs/charts/components/sankey/) · [Waterfall](https://kindui.dev/docs/charts/components/waterfall/) |

Explore [materials](https://kindui.dev/docs/charts/guides/materials/), [motion](https://kindui.dev/docs/charts/guides/motion/) and [accessibility](https://kindui.dev/docs/charts/guides/accessibility/) when adapting an example.

## AI agents

Install the Kind UI consumer skill:

```sh
npx skills add kind-ui/charts --skill kind-ui-charts
```

Start with the [agent consumer guide](https://kindui.dev/docs/charts/guides/ai-agents/). The docs site serves each chart page as Markdown at `llms.mdx/docs/components/<family>.md`, with its example source and API tables. The example source also lives in [`apps/docs/examples/<family>/`](https://github.com/kind-ui/charts/tree/main/apps/docs/examples).

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and checks. Local development requires Node 22.12+ and npm 11.9.

[Changelog](packages/charts/CHANGELOG.md) · [Release policy](docs/development.md) · [Security reporting](SECURITY.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

Created by [Bhavesh Chowdhury](https://github.com/bhaveshchow20). Free to use under the [MIT license](LICENSE).
