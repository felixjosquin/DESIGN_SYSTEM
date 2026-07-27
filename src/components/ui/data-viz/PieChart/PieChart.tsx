import { Pressable, View } from "react-native";
import { Easing } from "react-native-reanimated";
import { Pie, PolarChart } from "victory-native";
import type { PieSliceAnimation } from "./hooks/useAnimatedSharedSlice";
import { usePieChart } from "./hooks/usePieChart";
import { PieChartSlice } from "./PieChartSlice";
import type { PieChartProps } from "./types";

const ANIMATE: PieSliceAnimation = {
  type: "timing",
  duration: 5000,
  easing: Easing.elastic(0.5),
};

export const PieChart = ({ data }: PieChartProps) => {
  const { applyData, onPress, slicesRegistry } = usePieChart(data);

  return (
    <View style={{ minHeight: 100, width: "100%", flex: 1 }}>
      <Pressable onPress={onPress} style={{ minHeight: 300, width: "100%" }}>
        <PolarChart
          data={applyData}
          labelKey="id"
          valueKey="value"
          colorKey="color"
        >
          <Pie.Chart innerRadius={100}>
            {({ slice }) => (
              <PieChartSlice
                slice={slice}
                animate={ANIMATE}
                sliceRegistry={slicesRegistry}
              />
            )}
          </Pie.Chart>
        </PolarChart>
      </Pressable>
    </View>
  );
};
