# BarChart Component — Design Spec

**Date:** 2026-06-13  
**Status:** Approved  

---

## Context

The design system (Expo 56 / React Native 0.85.3 / NativeWind 4 / Gluestack UI) needs a data visualization component. This spec covers a `BarChart` component as the first dataviz building block.

Existing relevant deps already installed:
- `react-native-svg` ^15.15.5
- `react-native-reanimated` 4.3.1
- `react-native-worklets` 0.8.3

---

## Library

**Victory Native XL** (v37+, `victory-native` package).

- Renders via `@shopify/react-native-skia` (GPU-accelerated, to be installed)
- Built-in Reanimated integration for smooth animations
- `CartesianChart` + `Bar` + `StackedBar` + `Line` primitives cover all required modes
- Active maintenance, Expo-compatible via `expo install`

**Not chosen:**
- Victory Native v36 (SVG-based, less maintained, weaker animations)
- ECharts (heavy bundle, web-first, overkill for a design system)

---

## Architecture

```
src/components/ui/bar-chart/
├── index.tsx       # Public component + export
├── types.ts        # BarSeries, LineSeries, BarChartProps
├── utils.ts        # Theme color resolution (ColorRole → hex)
└── Legend.tsx      # Internal legend sub-component (row / column layout)
```

No sub-components exposed publicly. The component is fully prop-driven.

---

## Component API

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `Record<string, unknown>[]` | required | Array of data points. Each object = one group on the X axis. |
| `xKey` | `string` | required | Key used for X axis labels. |
| `series` | `BarSeries[]` | required | Bar series definitions (key, label, color). |
| `mode` | `"grouped" \| "stacked"` | `"grouped"` | Side-by-side bars or stacked bars. |
| `lines` | `LineSeries[]` | `[]` | Optional line overlays on a secondary Y axis. |
| `legendPosition` | `"top" \| "bottom" \| "left" \| "none"` | `"bottom"` | Legend placement. |
| `animate` | `boolean` | `true` | Enable grow-from-bottom entry animation. |
| `height` | `number` | `220` | Chart height in dp. |

### Type: `BarSeries`

```ts
type BarSeries = {
  key: string
  label: string
  color?: ColorRole | string  // ColorRole = semantic token, string = hex
}
```

`ColorRole` maps to the design system's semantic palette: `"primary" | "secondary" | "tertiary" | "error" | "success" | "warning" | "info"`.

**Default color sequence** (when `color` is omitted):

| Series index | Color token |
|---|---|
| 0 | `primary-500` |
| 1 | `tertiary-500` |
| 2 | `info-500` |
| 3 | `success-500` |
| 4 | `warning-500` |

### Type: `LineSeries`

```ts
type LineSeries = {
  key: string
  label: string
  color?: ColorRole | string
  yAxisSide?: "left" | "right"  // default: "right"
}
```

---

## Features

### Bar modes

**Grouped (`mode="grouped"`):** Multiple `Bar` primitives side by side within each X group. Uses Victory XL's `CartesianChart` with multiple `Bar` children.

**Stacked (`mode="stacked"`):** Uses Victory XL's `StackedBar` primitive. Bars share the same column and stack vertically.

### Line overlay

When `lines` is non-empty, a `Line` primitive is rendered on top of the bars. The line uses a secondary Y axis (`yAxisSide`, defaults to `"right"`). The legend always includes line entries alongside bar entries.

### Legend

Rendered as a row (top/bottom) or column (left) of dot + label pairs. Uses `legendPosition` prop. Hidden when `legendPosition="none"`. Legend dot color matches the series color.

### Animation

When `animate={true}`, bars grow from the baseline (Y=0) upward on mount, staggered by bar index. Uses Reanimated's `useSharedValue` + `withTiming` (easing: `Easing.out(Easing.cubic)`). Duration: 500ms per bar, stagger: 60ms per bar index. No animation on re-render (data changes) — only on mount.

### Color resolution

`utils.ts` exports a `resolveColor(color: ColorRole | string, colorScheme: "light" | "dark"): string` function:

- If `color` is a `ColorRole`, looks up `palettes[color][500]` from `tokens.ts` in light mode. In dark mode, uses the inverted shade (`palettes[color][400]`) to match the dark scale defined in `config.ts`.
- If `color` is a plain string (hex, rgb…), returns it as-is — dark mode is the consumer's responsibility.
- The caller passes `colorScheme` obtained via `useColorScheme()`.

> **Why not CSS variables:** Skia renders outside the React Native style system and cannot consume NativeWind CSS variables. Colors must be resolved to concrete hex values before being passed to Skia primitives.

---

## Usage example

```tsx
const data = [
  { month: "Jan", revenue: 42, costs: 30, margin: 12 },
  { month: "Fév", revenue: 58, costs: 35, margin: 23 },
  { month: "Mar", revenue: 51, costs: 28, margin: 19 },
]

<BarChart
  data={data}
  xKey="month"
  series={[
    { key: "revenue", label: "Revenu", color: "primary" },
    { key: "costs",   label: "Coûts",  color: "error" },
  ]}
  mode="grouped"
  lines={[
    { key: "margin", label: "Marge %", color: "info", yAxisSide: "right" }
  ]}
  legendPosition="bottom"
  animate
/>
```

---

## Out of scope

- Tooltip on press (not requested — can be added later)
- Horizontal bar orientation (not selected)
- Animation on data update / transition between datasets
- Axes customization (tick format, grid lines) — defaults only for now
- Accessibility labels on bars

---

## Installation step required

Before implementing, add the Skia dependency:

```bash
npx expo install @shopify/react-native-skia
```

Victory Native XL is already distributed as `victory-native` (v37+):

```bash
npx expo install victory-native
```
