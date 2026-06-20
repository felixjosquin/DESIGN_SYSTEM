import { CartesianChart } from "victory-native";
import { Box } from "../../box";
import type { InputFields, NumericalFields } from "../types";
import { BarsStacked } from "./BarStacked";
import { ANIMATE, FONT } from "./constant";
import { Lines } from "./Lines";
import type { BarChartProps } from "./types";

export const BarChart = <
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({
  data,
  xKey,
  yBar,
  yLine = [],
  isAnimate = true,
}: BarChartProps<RawData, XK, YK>) => {
  const yKeys = [...yBar.map((y) => y.yKey), ...yLine.map((y) => y.yKey)];
  const totals = data.map((v) =>
    yBar.reduce(
      (acc, y) => acc + ((v[y.yKey] as number) > 0 ? (v[y.yKey] as number) : 0),
      0,
    ),
  );
  const totals2 = data.map((v) =>
    yBar.reduce(
      (acc, y) => acc + ((v[y.yKey] as number) < 0 ? (v[y.yKey] as number) : 0),
      0,
    ),
  );

  const ydomain = [Math.min(0, ...totals2), Math.max(0, ...totals)] as const;

  const animate = isAnimate ? ANIMATE : undefined;

  return (
    <Box style={{ height: 200 }}>
      <CartesianChart
        data={data}
        xKey={xKey}
        yKeys={yKeys}
        domainPadding={{ left: 40, right: 40, top: 5, bottom: 5 }}
        xAxis={{ font: FONT, lineColor: "#ccc" }}
        yAxis={[{ font: FONT }]}
        domain={{ y: [...ydomain] }}
      >
        {({ points, chartBounds }) => (
          <>
            <BarsStacked<RawData, XK, YK>
              points={points}
              chartBounds={chartBounds}
              yBar={yBar}
              animate={animate}
            />
            <Lines<RawData, XK, YK>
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
