import { matchFont } from "@shopify/react-native-skia";
import { Easing } from "react-native-reanimated";

export const ROUNDED_CORNER = 4;

export const FONT = matchFont({
  fontFamily: "sans-serif",
  fontSize: 12,
  fontWeight: "bold",
});

export const ANIMATE = {
  type: "timing",
  duration: 1000,
  easing: Easing.elastic(1.5),
} as const;
