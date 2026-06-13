import { useColorScheme } from "nativewind";
import { StyleSheet, View } from "react-native";
import { Bar, CartesianChart } from "victory-native";
import { Legend } from "./Legend";
import type { BarChartProps } from "./types";
import { resolveColor } from "./utils";

export function BarChart({
  data,
  xKey,
  series,
  mode = "grouped",
  lines = [],
  legendPosition = "bottom",
  animate = true,
  height = 220,
}: BarChartProps) {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme ?? "light";

  const resolvedSeries = series.map((s, i) => ({
    ...s,
    resolvedColor: resolveColor(s.color, scheme, i),
  }));

  const resolvedLines = lines.map((l, i) => ({
    ...l,
    resolvedColor: resolveColor(l.color, scheme, series.length + i),
  }));

  const allEntries = [
    ...resolvedSeries.map((s) => ({ label: s.label, color: s.resolvedColor })),
    ...resolvedLines.map((l) => ({ label: l.label, color: l.resolvedColor })),
  ];

  const yKeys = [...series.map((s) => s.key), ...lines.map((l) => l.key)] as [
    string,
    ...string[],
  ];

  return (
    <View style={styles.wrapper}>
      {legendPosition === "top" && (
        <Legend entries={allEntries} position="top" />
      )}
      <View
        style={[
          styles.chartRow,
          legendPosition === "left" && styles.chartRowWithLegend,
        ]}
      >
        {legendPosition === "left" && (
          <Legend entries={allEntries} position="left" />
        )}
        <View style={{ flex: 1, height }}>
          <CartesianChart
            data={data as any}
            xKey={xKey as any}
            yKeys={yKeys as any}
            domainPadding={{ left: 20, right: 20, top: 10 }}
          >
            {({ points, chartBounds }: any) => (
              <>
                {resolvedSeries.map((s) => (
                  <Bar
                    key={s.key}
                    points={points[s.key]}
                    chartBounds={chartBounds}
                    color={s.resolvedColor}
                    roundedCorners={{ topLeft: 3, topRight: 3 }}
                  />
                ))}
              </>
            )}
          </CartesianChart>
        </View>
      </View>
      {legendPosition === "bottom" && (
        <Legend entries={allEntries} position="bottom" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  chartRow: {
    flexDirection: "column",
  },
  chartRowWithLegend: {
    flexDirection: "row",
    alignItems: "center",
  },
});
