import { palettes } from "@/design-system/tokens"
import type { ChartColorRole } from "./types"

const CHART_COLOR_ROLES: ChartColorRole[] = [
  "primary", "secondary", "tertiary", "error", "success", "warning", "info",
]

export const DEFAULT_SERIES_COLORS: ChartColorRole[] = [
  "primary", "tertiary", "info", "success", "warning",
]

function isChartColorRole(color: string): color is ChartColorRole {
  return (CHART_COLOR_ROLES as string[]).includes(color)
}

export function resolveColor(
  color: ChartColorRole | string | undefined,
  colorScheme: "light" | "dark",
  fallbackIndex?: number,
): string {
  const resolved =
    color ??
    (fallbackIndex !== undefined
      ? DEFAULT_SERIES_COLORS[fallbackIndex % DEFAULT_SERIES_COLORS.length]
      : "primary")

  if (isChartColorRole(resolved)) {
    const shade = colorScheme === "dark" ? 400 : 500
    return palettes[resolved][shade]
  }

  return resolved
}
