import { matchFont } from "@shopify/react-native-skia";

const fontStyle = {
  fontFamily: "sans-serif",
  fontSize: 12,
  fontWeight: "bold",
} as const;

export const font = matchFont(fontStyle);
