import type { SkPath } from "@shopify/react-native-skia";
import type { DerivedValue } from "react-native-reanimated";
import type { PieSliceData } from "victory-native";
import { AnimatedPieIcon } from "./components/AnimatedPieIcon";
import { AnimatedPieSlice } from "./components/AnimatedPieSlice";
import type { PieSliceAnimation } from "./hooks/useAnimatedSharedSlice";

type Props = {
  slice: PieSliceData;
  animate: PieSliceAnimation;
  sliceRegistry: React.RefObject<Record<string, DerivedValue<SkPath>>>;
};

export const PieChartSlice = ({ slice, animate, sliceRegistry }: Props) => (
  <>
    <AnimatedPieSlice
      slice={slice}
      animate={animate}
      sliceRegistry={sliceRegistry}
    />
    <AnimatedPieIcon slice={slice} animate={animate} />
  </>
);
