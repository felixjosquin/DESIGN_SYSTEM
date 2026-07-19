import partition from "lodash/partition";
import sum from "lodash/sum";
import { CartesianChart } from "victory-native";
import { useColorTheme } from "@/hooks/useColorTheme";
import { useTheme } from "@/hooks/useTheme";
import { toDarkMode } from "@/utils";
import { Box } from "../../box";
import { defaultCharColor, reverseDefaultCharColor } from "../defaultColors";
import type { InputFields, NumericalFields } from "../types";
import { BarsStacked } from "./components/BarStacked";
import { Lines } from "./components/Lines";
import { ANIMATE, FONT } from "./constant";
import type { BarChartProps } from "./types";

const useBarChart = <
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({
  data,
  yBarConfig,
  yLineConfig = [],
  yDomain,
}: Pick<
  BarChartProps<RawData, XK, YK>,
  "yBarConfig" | "yLineConfig" | "yDomain" | "data"
>) => {
  const theme = useTheme();
  const yKeys = [
    ...yBarConfig.map((y) => y.yKey),
    ...yLineConfig.map((y) => y.yKey),
  ];

  const yBar = yBarConfig.map(({ color, dotted, ...rest }, i) => {
    const barColor = color ?? defaultCharColor[i % defaultCharColor.length];

    return {
      ...rest,
      color: theme === "dark" ? toDarkMode(barColor) : barColor,
      dotted: dotted ?? false,
    };
  });

  const yLine = yLineConfig.map(({ color, ...rest }, i) => {
    const lineColor =
      reverseDefaultCharColor[i % reverseDefaultCharColor.length];

    return {
      ...rest,
      color: theme === "dark" ? toDarkMode(lineColor) : lineColor,
    };
  });

  const ypt = data.flatMap((d) => {
    const [ybp, ybnp] = partition(
      yBar.map(({ yKey }) => Number(d[yKey])),
      (p) => p > 0,
    );

    const yl = yLine.map(({ yKey }) => Number(d[yKey]));

    return [...yl, sum(ybp), sum(ybnp)];
  });

  return {
    yKeys,
    yLine,
    yBar,
    yD: yDomain ?? [Math.min(0, ...ypt), Math.max(0, ...ypt)],
  };
};

export const BarChart = <
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({
  data,
  xKey,
  yBarConfig,
  yLineConfig,
  yDomain,
  isAnimate = true,
  showXLabel = true,
  formatXLabel,
}: BarChartProps<RawData, XK, YK>) => {
  const { typography, outline } = useColorTheme();

  const { yKeys, yBar, yLine, yD } = useBarChart({
    yBarConfig,
    yLineConfig,
    yDomain,
    data,
  });

  const animate = isAnimate ? ANIMATE : undefined;

  return (
    <Box style={{ minHeight: 200, width: "100%" }}>
      <CartesianChart
        data={data}
        xKey={xKey}
        yKeys={yKeys}
        domainPadding={{ left: 40, right: 40 }}
        frame={{ lineWidth: 0 }}
        xAxis={{
          font: showXLabel ? FONT : undefined,
          tickCount: data.length,
          lineWidth: 0,
          labelColor: typography[900],
          labelOffset: 0,
          formatXLabel,
        }}
        yAxis={[
          {
            font: FONT,
            lineColor: outline[300],
            labelColor: typography[900],
          },
        ]}
        domain={{ y: yD }}
      >
        {({ points, chartBounds }) => (
          <>
            <BarsStacked<RawData, YK>
              points={points}
              chartBounds={chartBounds}
              yBar={yBar}
              animate={animate}
            />
            <Lines<RawData, YK>
              points={points}
              chartBounds={chartBounds}
              yLine={yLine}
              animate={animate}
            />
          </>
        )}
      </CartesianChart>
    </Box>
  );
};
