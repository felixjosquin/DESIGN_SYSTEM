import type { InputFields, NumericalFields } from "../types";

export type BarChartProps<
  RawData extends Record<string, unknown>,
  XK extends keyof InputFields<RawData>,
  YK extends keyof NumericalFields<RawData>,
> = {
  data: RawData[];
  xKey: XK;
  yBar: { yKey: YK; color: string; dotted: boolean }[];
  yLine?: { yKey: YK; color: string }[];
  isAnimate?: boolean;
};
