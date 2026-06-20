import type { ChartBounds, PointsArray } from "victory-native";
import type {
  InputFields,
  NumericalFields,
  PathAnimationConfig,
} from "../types";
import { Line } from "./components/Line";
import type { BarChartProps } from "./types";

type Props<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
> = {
  points: Record<YK, PointsArray>;
  chartBounds: ChartBounds;
  yLine: NonNullable<BarChartProps<RawData, XK, YK>["yLine"]>;
  animate: PathAnimationConfig | undefined;
};

export const Lines = <
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
>({
  points,
  yLine,
  animate,
}: Props<RawData, XK, YK>) =>
  yLine.map(({ yKey, color }) => (
    <Line
      key={yKey.toString()}
      points={points[yKey]}
      color={color}
      animate={animate}
    />
  ));
