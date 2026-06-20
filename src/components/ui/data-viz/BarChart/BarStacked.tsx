import {
  type ChartBounds,
  type PointsArray,
  type StackedBarOptionsFn,
  useStackedBarPaths,
} from "victory-native";
import type {
  InputFields,
  NumericalFields,
  PathAnimationConfig,
} from "../types";
import { Bar } from "./components/Bar";
import { ROUNDED_CORNER } from "./constant";
import type { BarChartProps } from "./types";

const barOptions: StackedBarOptionsFn = ({ isBottom, isTop }) => {
  if (isTop) {
    return {
      roundedCorners: {
        topLeft: ROUNDED_CORNER,
        topRight: ROUNDED_CORNER,
      },
    };
  }
  if (isBottom) {
    return {
      roundedCorners: {
        bottomRight: ROUNDED_CORNER,
        bottomLeft: ROUNDED_CORNER,
      },
    };
  }

  return {};
};

type Props<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
> = {
  points: Record<YK, PointsArray>;
  chartBounds: ChartBounds;
  yBar: BarChartProps<RawData, XK, YK>["yBar"];
  animate: PathAnimationConfig | undefined;
};

export const BarsStacked = <
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({
  points,
  chartBounds,
  yBar,
  animate,
}: Props<RawData, XK, YK>) => {
  const dataPoints = yBar.map((y) => points[y.yKey]);
  const barDashes = yBar.map((y) => y.dotted);

  const paths = useStackedBarPaths({
    points: dataPoints,
    chartBounds,
    innerPadding: 0.5,
    barCount: dataPoints[0].length < 5 ? 5 : undefined,
    colors: yBar.map((y) => y.color),
    barOptions,
  });

  return (
    <>
      {paths.map((path) => (
        <Bar
          key={path.key}
          path={path}
          isDash={barDashes[Number(path.key[0])]}
          animate={animate}
        />
      ))}
    </>
  );
};
