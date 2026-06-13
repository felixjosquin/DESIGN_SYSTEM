import type { FontDefinition } from "../types";

const fontSize: FontDefinition["fontSize"] = {
  "2xs": 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
  "6xl": 60,
};

const fontWeight: FontDefinition["fontWeight"] = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};

export const FontToken: FontDefinition = {
  fontWeight,
  fontSize,
};
