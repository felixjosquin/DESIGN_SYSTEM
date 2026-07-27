export type RawData = {
  id: string;
  color: string;
  value: number;
  subData?: RawData[];
};

export type SharedSlice = {
  centerX: number;
  centerY: number;
  radius: number;
  innerRadius: number;
  startAngle: number;
  endAngle: number;
  sliceIsEntireCircle: number;
  sweepAngle: number;
};

export type PieChartProps = {
  data: RawData[];
};
