import { FillType, Skia, type SkPath } from "@shopify/react-native-skia";
import { useDerivedValue } from "react-native-reanimated";
import type { PieSliceData } from "victory-native";
import type { SharedSlice } from "../types";
import {
  type PieSliceAnimation,
  useAnimatedSharedSlice,
} from "./useAnimatedSharedSlice";

export type { PieSliceAnimation };

const getSlicePathFromSlice = (slice: SharedSlice): SkPath => {
  "worklet";

  const isEntireCircle = slice.sliceIsEntireCircle === 1;
  const path = Skia.Path.Make();
  // Draw the outer arc
  path.arcToOval(
    Skia.XYWHRect(
      slice.centerX - slice.radius,
      slice.centerY - slice.radius,
      slice.radius * 2,
      slice.radius * 2,
    ),
    slice.startAngle,
    slice.endAngle - slice.startAngle,
    false,
  );
  if (isEntireCircle) {
    path.addOval(
      Skia.XYWHRect(
        slice.centerX - slice.radius,
        slice.centerY - slice.radius,
        slice.radius * 2,
        slice.radius * 2,
      ),
    );
  }

  if (slice.innerRadius > 0) {
    if (isEntireCircle) {
      path.addOval(
        Skia.XYWHRect(
          slice.centerX - slice.innerRadius,
          slice.centerY - slice.innerRadius,
          slice.innerRadius * 2,
          slice.innerRadius * 2,
        ),
      );
      path.setFillType(FillType.EvenOdd);
    } else {
      path.arcToOval(
        Skia.XYWHRect(
          slice.centerX - slice.innerRadius,
          slice.centerY - slice.innerRadius,
          slice.innerRadius * 2,
          slice.innerRadius * 2,
        ),
        slice.endAngle,
        slice.startAngle - slice.endAngle,
        false,
      );
    }
  } else {
    path.lineTo(slice.centerX, slice.centerY);
  }

  return path;
};

export const useAnimatedPieSlicePath = ({
  animate,
  slice,
}: {
  slice: PieSliceData;
  animate: PieSliceAnimation;
}) => {
  const sharedSlice = useAnimatedSharedSlice({ slice, animate });

  const path = useDerivedValue<SkPath>(
    () => getSlicePathFromSlice(sharedSlice.value),
    [],
  );

  return { path };
};
