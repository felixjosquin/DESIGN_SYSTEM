import { COLORS_THEME } from "@/design-system";
import type { ChartColorRole } from "./types";

const CHART_COLOR_ROLES: ChartColorRole[] = [
  "primary",
  "secondary",
  "tertiary",
  "error",
  "success",
  "warning",
  "info",
];

export const DEFAULT_SERIES_COLORS: ChartColorRole[] = [
  "primary",
  "tertiary",
  "info",
  "success",
  "warning",
];

function isChartColorRole(color: string): color is ChartColorRole {
  return (CHART_COLOR_ROLES as string[]).includes(color);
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
      : "primary");

  if (isChartColorRole(resolved)) {
    return COLORS_THEME[colorScheme][resolved][500];
  }

  return resolved;
}
