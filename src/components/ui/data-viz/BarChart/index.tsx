import { Fragment } from "react/jsx-runtime";
import { StyleSheet, Text, View } from "react-native";
import { Easing } from "react-native-reanimated";
import {
  AnimatedPath,
  CartesianChart,
  type ChartBounds,
  type PointsArray,
  useStackedBarPaths,
} from "victory-native";
import { font } from "./constant";

export type InputFieldType = number | string;
export type MaybeNumber = number | null | undefined;

export type NumericalFields<T> = {
  [K in keyof T as T[K] extends MaybeNumber ? K : never]: T[K];
};

type InputFields<T> = {
  [K in keyof T as T[K] extends InputFieldType
    ? K
    : never]: T[K] extends InputFieldType ? T[K] : never;
};

type Props<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
> = {
  data: RawData[];
  xKey: XK;
  yBar: { yKey: YK; color: string; dotted: boolean }[];
  yLine?: { yKey: YK; color: string; connectMissingData: boolean }[];
  animate?: boolean;
};

function MyStackedBars({
  points,
  chartBounds,
  innerPadding,
  barCount,
  barWidth,
  colors,
}: {
  points: PointsArray[];
  chartBounds: ChartBounds;
  innerPadding?: number;
  barWidth?: number;
  barCount?: number;
  colors?: string[];
}) {
  const paths = useStackedBarPaths({
    points,
    chartBounds,
    innerPadding,
    barWidth,
    barCount,
    colors,
  });

  return (
    <>
      {paths.map((p, index) => (
        <Fragment key={p.key}>
          <AnimatedPath
            key={`${p.key}-${index.toString()}`}
            path={p.path}
            style="stroke"
            strokeWidth={2}
            color={p.color}
            animate={{
              type: "timing",
              duration: 1000,
              easing: Easing.elastic(1.5),
            }}
          />
          <AnimatedPath
            path={p.path}
            style="fill"
            color={p.color}
            opacity={0.4}
            animate={{
              type: "timing",
              duration: 1000,
              easing: Easing.elastic(1.5),
            }}
          />
        </Fragment>
      ))}
    </>
  );
}

export function BarChart<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({ data, xKey, yBar, yLine = [], animate = true }: Props<RawData, XK, YK>) {
  const yKeys = [...yBar.map((y) => y.yKey), ...yLine.map((y) => y.yKey)];
  const totals = data.map((v) =>
    yBar.reduce((acc, y) => acc + (v[y.yKey] > 0 ? v[y.yKey] : 0), 0),
  );
  const totals2 = data.map((v) =>
    yBar.reduce((acc, y) => acc + (v[y.yKey] < 0 ? v[y.yKey] : 0), 0),
  );

  const ydomain = [Math.min(0, ...totals2), Math.max(0, ...totals)] as const;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progression React Native</Text>

      <View style={styles.chartContainer}>
        <CartesianChart
          data={data}
          xKey={xKey}
          yKeys={yKeys}
          domainPadding={{ left: 40, right: 40, top: 5, bottom: 5 }}
          xAxis={{ font, lineColor: "#ccc" }}
          yAxis={[{ font }]}
          domain={{ y: [...ydomain] }}
        >
          {({ points, chartBounds }) => (
            <MyStackedBars
              chartBounds={chartBounds}
              points={yBar.map((y) => points[y.yKey])}
              colors={yBar.map((y) => y.color)}
              innerPadding={0.5}
              barCount={data.length < 5 ? 5 : undefined}
            />
          )}
        </CartesianChart>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  chartContainer: { width: 350, height: 200 }, // Important: donner une taille au conteneur
});

// <Bar
//   chartBounds={chartBounds}
//   points={points.n}
//   color="#755326"
//   animate={{
//     type: "timing",
//     duration: 1000,
//     easing: Easing.elastic(1.5),
//   }}
// />
// <Line
//   points={points.m}
//   color="#267575"
//   curveType="natural"
//   strokeWidth={3}
//   connectMissingData
//   animate={{
//     type: "timing",
//     duration: 1000,
//     easing: Easing.elastic(1.5),
//   }}
