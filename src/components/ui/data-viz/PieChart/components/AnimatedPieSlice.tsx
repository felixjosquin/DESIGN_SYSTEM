import { Path, type SkPath } from "@shopify/react-native-skia";
import { useEffect } from "react";
import type { DerivedValue } from "react-native-reanimated";
import type { PieSliceData } from "victory-native";
import { useAnimatedPieSlicePath } from "../hooks/useAnimatedPieSlice";
import type { PieSliceAnimation } from "../hooks/useAnimatedSharedSlice";

type Props = {
  slice: PieSliceData;
  animate: PieSliceAnimation;
  sliceRegistry: React.RefObject<Record<string, DerivedValue<SkPath>>>;
};

export const AnimatedPieSlice = ({ slice, animate, sliceRegistry }: Props) => {
  const { path } = useAnimatedPieSlicePath({
    slice,
    animate,
  });

  useEffect(() => {
    sliceRegistry.current[slice.label] = path;

    return () => {
      delete sliceRegistry.current[slice.label];
    };
  }, [slice, path, sliceRegistry.current]);

  return <Path path={path} style="fill" color={slice.color} />;
};
