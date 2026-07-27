import type { SkPath } from "@shopify/react-native-skia";
import { useCallback, useMemo, useRef, useState } from "react";
import type { GestureResponderEvent } from "react-native";
import type { DerivedValue } from "react-native-reanimated";
import type { RawData } from "../types";

const flatSlice = (
  slices: RawData[],
  parentId: string | undefined,
): (Omit<RawData, "subData"> & { parentId: string | undefined })[] => {
  const flatSlices = slices.map(({ subData = [], ...rest }) => ({
    slice: { ...rest, parentId },
    subSlice: flatSlice(subData, rest.id),
  }));

  return [
    ...flatSlices.map((f) => f.slice),
    ...flatSlices.flatMap((f) => f.subSlice),
  ];
};

export const usePieChart = (data: RawData[]) => {
  const slicesRegistry = useRef<Record<string, DerivedValue<SkPath>>>({});
  const [selectSlice, setSelectSlice] = useState<string | undefined>(undefined);

  const flatData = useMemo(() => flatSlice(data, undefined), [data]);

  const applyData = useMemo(
    () =>
      flatData.map((d) => ({
        ...d,
        value: d.parentId === selectSlice ? d.value : 0,
      })),
    [flatData, selectSlice],
  );

  const onPress = useCallback(
    (ev: GestureResponderEvent) => {
      const { locationX, locationY } = ev.nativeEvent;

      const id = Object.entries(slicesRegistry.current).find(([_id, path]) =>
        path.get().contains(locationX, locationY),
      )?.[0];

      if (id !== undefined) {
        const shouldGoBack = !flatData.some((d) => d.parentId === id);
        setSelectSlice(shouldGoBack ? undefined : id);
      }
    },
    [flatData],
  );

  return { applyData, onPress, slicesRegistry };
};
