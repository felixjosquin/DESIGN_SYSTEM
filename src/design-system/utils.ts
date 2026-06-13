import { objectFromKeys } from "@/utils";
import { SHADES } from "./constant";
import type { ColorDefinition, Shade } from "./types";

const DARK_SHADES: Record<Shade, Shade> = {
  0: 950,
  50: 900,
  100: 800,
  200: 700,
  300: 600,
  400: 500,
  500: 400,
  600: 300,
  700: 200,
  800: 100,
  900: 50,
  950: 0,
};

export const buildDarkColorDefinition = (lightColor: ColorDefinition) =>
  objectFromKeys(SHADES, (shade) => lightColor[DARK_SHADES[shade]]);
