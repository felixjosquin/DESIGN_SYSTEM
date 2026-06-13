import { vars } from "nativewind";
import { COLORS_THEME } from "@/design-system";
import type { ColorPalette, ColorRole } from "@/design-system/types";
import { typedObjectEntries } from "@/utils";

const hexToRgb = (hex: string): string => {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);

  return `${r} ${g} ${b}`;
};

const buildColorDefinitionVar = (
  colorRole: ColorRole,
  colors: ColorPalette[keyof ColorPalette],
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(colors).map(([shade, color]) => [
      `--color-${colorRole}-${shade}`,
      hexToRgb(color),
    ]),
  );

const buildPaletteColorsVars = (
  palette: ColorPalette,
): Record<string, string> =>
  Object.fromEntries(
    typedObjectEntries(palette).flatMap(([colorRole, colors]) =>
      Object.entries(buildColorDefinitionVar(colorRole, colors)),
    ),
  );

export const config = {
  light: vars(buildPaletteColorsVars(COLORS_THEME.light)),
  dark: vars(buildPaletteColorsVars(COLORS_THEME.dark)),
};
