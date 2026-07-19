import type {
  BACKGROUND_VARIANT_SHADES,
  COLOR_ROLES,
  FONT_SIZE,
  FONT_WEIGHT,
  INDICATOR_COLORS,
  ROUNDED,
  SHADES,
  SPACING,
} from "./constant";

export type ColorRole = (typeof COLOR_ROLES)[number];
export type Shade = (typeof SHADES)[number];
export type BackgroundVariantShades =
  (typeof BACKGROUND_VARIANT_SHADES)[number];
export type IndicatorColors = (typeof INDICATOR_COLORS)[number];
export type Spacing = (typeof SPACING)[number];
export type Rounded = (typeof ROUNDED)[number];
export type FontSize = (typeof FONT_SIZE)[number];
export type FontWeight = (typeof FONT_WEIGHT)[number];

export type ColorDefinition = Record<Shade, string>;
export type BackgroundSColors = Record<BackgroundVariantShades | Shade, string>;
export type IndicatorsColors = Record<IndicatorColors, string>;
export type ChartColor = string[];
export type ColorPalette = Record<
  Exclude<ColorRole, "indicator" | "background">,
  ColorDefinition
> & {
  background: BackgroundSColors;
  indicator: IndicatorsColors;
};

export type SpacingDefinition = Record<Spacing, number>;
export type RoundedDefinition = Record<Rounded, number>;
export type FontDefinition = {
  fontSize: Record<FontSize, number>;
  fontWeight: Record<FontWeight, number>;
};

export type ThemeVariant<T> = {
  light: T;
  dark: T;
};
