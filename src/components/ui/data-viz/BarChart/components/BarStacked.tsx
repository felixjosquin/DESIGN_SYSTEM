import {
  type ChartBounds,
  type PointsArray,
  type StackedBarOptionsFn,
  useStackedBarPaths,
} from "victory-native";
import type { NumericalFields, PathAnimationConfig } from "../../types";
import { ROUNDED_CORNER } from "../constant";
import type { BarConfig } from "../types";
import { Bar } from "./Bar";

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
  YK extends keyof NumericalFields<RawData>,
> = {
  points: Record<YK, PointsArray>;
  chartBounds: ChartBounds;
  yBar: BarConfig<RawData, YK>[];
  animate: PathAnimationConfig | undefined;
};

export const BarsStacked = <
  RawData extends Record<string, unknown>,
  YK extends keyof NumericalFields<RawData>,
>({
  points,
  chartBounds,
  yBar,
  animate,
}: Props<RawData, YK>) => {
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

  return paths.map((path) => (
    <Bar
      key={path.key}
      path={path}
      isDash={barDashes[Number(path.key[0])]}
      animate={animate}
    />
  ));
};
