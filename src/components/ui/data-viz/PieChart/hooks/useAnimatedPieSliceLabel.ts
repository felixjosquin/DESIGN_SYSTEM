import { type SkFont, useFont } from "@shopify/react-native-skia";
import { interpolate, useDerivedValue } from "react-native-reanimated";
import type { PieSliceData } from "victory-native";
import {
  type PieSliceAnimation,
  useAnimatedSharedSlice,
} from "./useAnimatedSharedSlice";

const EMOJI_FONT = require("../../../../../../assets/fonts/NotoColorEmoji.ttf");

const RADIAN = Math.PI / 180;

const MINIMUM_LABEL_THRESHOLD_UP = 20;
const MINIMUM_LABEL_THRESHOLD_DOWN = 5;

const getGlyphWidth = (text: string, font: SkFont) => {
  "worklet";

  return font
    .getGlyphWidths(font.getGlyphIDs(text))
    .reduce((acc, v) => acc + v, 0);
};

const getMidValue = (value1: number, value2: number) => {
  "worklet";

  return (value1 + value2) / 2;
};

export const useAnimatedPieSliceLabel = ({
  slice,
  animate,
}: {
  slice: PieSliceData;
  animate: PieSliceAnimation;
}) => {
  const text = "🍎";
  const font = useFont(EMOJI_FONT, 16);

  const sharedSlice = useAnimatedSharedSlice({ slice, animate });

  const labelPosition = useDerivedValue(() => {
    const { endAngle, startAngle, innerRadius, radius: outerRadius } =
      sharedSlice.value;

    const angle = getMidValue(startAngle, endAngle) * RADIAN;
    const radius = getMidValue(innerRadius, outerRadius);

    return { angle, radius };
  });

  const x = useDerivedValue(() => {
    const { angle, radius } = labelPosition.value;
    const textWidth = font !== null ? getGlyphWidth(text, font) : 0;

    return sharedSlice.value.centerX - textWidth / 2 + radius * Math.cos(angle);
  });

  const y = useDerivedValue(() => {
    const { angle, radius } = labelPosition.value;

    return sharedSlice.value.centerY + radius * Math.sin(angle);
  });

  const opacity = useDerivedValue(() => {
    const { sweepAngle } = sharedSlice.value;

    return interpolate(
      sweepAngle,
      [MINIMUM_LABEL_THRESHOLD_DOWN, MINIMUM_LABEL_THRESHOLD_UP],
      [0, 1],
      "clamp",
    );
  });

  return { x, y, opacity, font, text };
};
