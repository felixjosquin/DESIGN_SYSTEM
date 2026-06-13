export type ChartColorRole =
  | "primary"
  | "secondary"
  | "tertiary"
  | "error"
  | "success"
  | "warning"
  | "info";

export type BarSeries = {
  key: string;
  label: string;
  color?: ChartColorRole | string;
};

export type LineSeries = {
  key: string;
  label: string;
  color?: ChartColorRole | string;
  yAxisSide?: "left" | "right";
};

export type LegendPosition = "top" | "bottom" | "left" | "none";

export type BarChartProps = {
  data: Record<string, string | number>[];
  xKey: string;
  series: BarSeries[];
  mode?: "grouped" | "stacked";
  lines?: LineSeries[];
  legendPosition?: LegendPosition;
  animate?: boolean;
  height?: number;
};
