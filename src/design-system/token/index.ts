import type { ColorPalette, ThemeVariant } from "../types";
import { buildDarkColorDefinition } from "../utils";
import {
  background,
  brand,
  error,
  indicatorColors,
  info,
  outline,
  secondary,
  success,
  tertiary,
  typography,
  warning,
} from "./colors";

const lightTheme: ColorPalette = {
  primary: brand,
  secondary,
  tertiary,
  typography,
  outline,
  background: background.light,
  error,
  success,
  warning,
  info,
  indicator: indicatorColors.light,
};

const darkTheme: ColorPalette = {
  primary: buildDarkColorDefinition(brand),
  secondary: buildDarkColorDefinition(secondary),
  tertiary: buildDarkColorDefinition(tertiary),
  typography: buildDarkColorDefinition(typography),
  outline: buildDarkColorDefinition(outline),
  background: background.dark,
  error: buildDarkColorDefinition(error),
  success: buildDarkColorDefinition(success),
  warning: buildDarkColorDefinition(warning),
  info: buildDarkColorDefinition(info),
  indicator: indicatorColors.dark,
};

export const COLORS_THEME: ThemeVariant<ColorPalette> = {
  light: lightTheme,
  dark: darkTheme,
};
