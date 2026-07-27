import { Text } from "@shopify/react-native-skia";
import type { PieSliceData } from "victory-native";
import { useAnimatedPieSliceLabel } from "../hooks/useAnimatedPieSliceLabel";
import type { PieSliceAnimation } from "../hooks/useAnimatedSharedSlice";

type Props = {
  slice: PieSliceData;
  animate: PieSliceAnimation;
};

export const AnimatedPieIcon = ({ slice, animate }: Props) => {
  const { x, y, opacity, font, text } = useAnimatedPieSliceLabel({
    slice,
    animate,
  });

  if (!font) {
    return null;
  }

  return (
    <Text
      font={font}
      text={text}
      x={x}
      y={y}
      opacity={opacity}
      color={"yellow"}
    />
  );
};
