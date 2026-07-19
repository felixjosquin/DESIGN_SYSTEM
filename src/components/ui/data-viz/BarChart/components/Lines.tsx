import type { ChartBounds, PointsArray } from "victory-native";
import type { NumericalFields, PathAnimationConfig } from "../../types";
import type { LineConfig } from "../types";
import { Line } from "./Line";

type Props<
  RawData extends Record<string, unknown>,
  YK extends keyof NumericalFields<RawData>,
> = {
  points: Record<YK, PointsArray>;
  chartBounds: ChartBounds;
  yLine: LineConfig<RawData, YK>[];
  animate: PathAnimationConfig | undefined;
};

export const Lines = <
  RawData extends Record<string, unknown>,
  YK extends keyof NumericalFields<RawData>,
>({
  points,
  yLine,
  animate,
}: Props<RawData, YK>) =>
  yLine.map(({ yKey, color }) => (
    <Line
      key={yKey.toString()}
      points={points[yKey]}
      color={color}
      animate={animate}
    />
  ));
