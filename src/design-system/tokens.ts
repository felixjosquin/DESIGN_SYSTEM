/** Échelle complète d'une couleur (compatible gluestack-ui). */
export type Shade =
  | 0
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 950;

/** Rôles de couleur sémantiques disponibles en classes Tailwind (`bg-*`, `text-*`, …). */
export const colorRoles = [
  "primary",
  "secondary",
  "tertiary",
  "typography",
  "outline",
  "background",
  "error",
  "success",
  "warning",
  "info",
] as const;

export type ColorRole = (typeof colorRoles)[number];

/**
 * Palette de marque (Rose / Corail) — valeurs hex de référence (mode light).
 * En mode dark, l'échelle est inversée par le provider (cf. config.ts).
 */
export const brand: Record<Shade, string> = {
  0: "#FFF5F6",
  50: "#FFF1F2",
  100: "#FFE4E6",
  200: "#FECDD3",
  300: "#FDA4AF",
  400: "#FB7185",
  500: "#F43F5E",
  600: "#E11D48",
  700: "#BE123C",
  800: "#9F1239",
  900: "#881337",
  950: "#4C0519",
};

/**
 * Palettes sémantiques complètes — valeurs hex de référence (mode light).
 * En mode dark, l'échelle est inversée par le provider (cf. config.ts).
 * `primary` réutilise la palette de marque `brand`.
 */
export const palettes: Record<ColorRole, Record<Shade, string>> = {
  primary: brand,
  secondary: {
    0: "#FDFDFD",
    50: "#FBFBFB",
    100: "#F6F6F6",
    200: "#F2F2F2",
    300: "#EDEDED",
    400: "#E6E6E7",
    500: "#D9D9DB",
    600: "#C6C7C7",
    700: "#BDBDBD",
    800: "#B1B1B1",
    900: "#A5A4A4",
    950: "#9D9D9D",
  },
  tertiary: {
    0: "#FFFAF5",
    50: "#FFF2E5",
    100: "#FFE9D5",
    200: "#FED1AA",
    300: "#FDB474",
    400: "#FB9D4B",
    500: "#E78128",
    600: "#D7751F",
    700: "#B4621A",
    800: "#824917",
    900: "#6C3D13",
    950: "#543112",
  },
  typography: {
    0: "#FEFEFF",
    50: "#F5F5F5",
    100: "#E5E5E5",
    200: "#DBDBDC",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#8C8C8C",
    600: "#737373",
    700: "#525252",
    800: "#404040",
    900: "#262627",
    950: "#171717",
  },
  outline: {
    0: "#FDFEFE",
    50: "#F3F3F3",
    100: "#E6E6E6",
    200: "#DDDCDB",
    300: "#D3D3D3",
    400: "#A5A3A3",
    500: "#8C8D8D",
    600: "#737474",
    700: "#535252",
    800: "#414141",
    900: "#272624",
    950: "#1A1717",
  },
  background: {
    0: "#FFFFFF",
    50: "#F6F6F6",
    100: "#F2F1F1",
    200: "#DCDBDB",
    300: "#D5D4D4",
    400: "#A2A3A3",
    500: "#8E8E8E",
    600: "#747474",
    700: "#535252",
    800: "#414040",
    900: "#272625",
    950: "#121212",
  },
  error: {
    0: "#FEE9E9",
    50: "#FEE2E2",
    100: "#FECACA",
    200: "#FCA5A5",
    300: "#F87171",
    400: "#EF4444",
    500: "#E63535",
    600: "#DC2626",
    700: "#B91C1C",
    800: "#991B1B",
    900: "#7F1D1D",
    950: "#531313",
  },
  success: {
    0: "#E4FFF4",
    50: "#CAFFE8",
    100: "#A2F1C0",
    200: "#84D3A2",
    300: "#66B584",
    400: "#489766",
    500: "#348352",
    600: "#2A7948",
    700: "#206F3E",
    800: "#166534",
    900: "#14532D",
    950: "#1B3224",
  },
  warning: {
    0: "#FFF9F5",
    50: "#FFF4EC",
    100: "#FFE7D5",
    200: "#FECDAA",
    300: "#FDAD74",
    400: "#FB954B",
    500: "#E77828",
    600: "#D76C1F",
    700: "#B45A1A",
    800: "#824417",
    900: "#6C3813",
    950: "#542D12",
  },
  info: {
    0: "#ECF8FE",
    50: "#C7EBFC",
    100: "#A2DDFA",
    200: "#7CCFF8",
    300: "#57C2F6",
    400: "#32B4F4",
    500: "#0DA6F2",
    600: "#0B8DCD",
    700: "#0973A8",
    800: "#075A83",
    900: "#05405D",
    950: "#032638",
  },
};

/** Échelle d'espacement (en points / px logiques RN). */
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
  "4xl": 64,
} as const;

export type SpacingToken = keyof typeof spacing;

/** Rayons d'arrondi. */
export const radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  "2xl": 24,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radii;

/** Tailles de police (alignées sur l'échelle gluestack `size` des composants Text/Heading). */
export const fontSize = {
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
} as const;

export type FontSizeToken = keyof typeof fontSize;

/** Graisses de police. */
export const fontWeight = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
} as const;

export type FontWeightToken = keyof typeof fontWeight;

export const tokens = {
  colorRoles,
  brand,
  palettes,
  spacing,
  radii,
  fontSize,
  fontWeight,
} as const;

export default tokens;
