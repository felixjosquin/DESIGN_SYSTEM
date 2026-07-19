import type { PartialBy } from "@/types";
import type { InputFields, NumericalFields } from "../types";

export type LineConfig<
  RawData extends Record<string, unknown>,
  YK extends keyof NumericalFields<RawData>,
> = { yKey: YK; color: string };

export type BarConfig<
  RawData extends Record<string, unknown>,
  YK extends keyof NumericalFields<RawData>,
> = { yKey: YK; color: string; dotted: boolean };

export type BarChartProps<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
> = {
  data: RawData[];
  xKey: XK;
  yBarConfig: PartialBy<BarConfig<RawData, YK>, "dotted" | "color">[];
  yLineConfig?: PartialBy<LineConfig<RawData, YK>, "color">[];
  isAnimate?: boolean;
  yDomain?: [number, number];
  showXLabel?: boolean;
  formatXLabel?: (label: RawData[XK]) => string;
};
