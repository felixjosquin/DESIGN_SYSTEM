import { useEffect } from "react";
import {
  type SharedValue,
  useSharedValue,
  type WithTimingConfig,
  withTiming,
} from "react-native-reanimated";
import type { PieSliceData } from "victory-native";
import type { SharedSlice } from "../types";

export type PieSliceAnimation = { type: "timing" } & WithTimingConfig;

const getSharedSliceFromSlice = (slice: PieSliceData): SharedSlice => {
  "worklet";

  return {
    centerX: slice.center.x,
    centerY: slice.center.y,
    radius: slice.radius,
    innerRadius: slice.innerRadius,
    sliceIsEntireCircle: Number(slice.sliceIsEntireCircle),
    startAngle: slice.startAngle,
    endAngle: slice.endAngle,
    sweepAngle: slice.sweepAngle,
  };
};

export const useAnimatedSharedSlice = ({
  slice,
  animate,
}: {
  slice: PieSliceData;
  animate: PieSliceAnimation;
}): SharedValue<SharedSlice> => {
  const sharedSlice = useSharedValue<SharedSlice>(
    getSharedSliceFromSlice(slice),
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: only re-animate when the slice changes
  useEffect(() => {
    sharedSlice.value = withTiming(getSharedSliceFromSlice(slice), animate);
  }, [slice]);

  return sharedSlice;
};
