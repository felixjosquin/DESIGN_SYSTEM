import {
  AnimatedPath,
  type PointsArray,
  Scatter,
  useLinePath,
} from "victory-native";
import type { PathAnimationConfig } from "../../types";

type Props = {
  points: PointsArray;
  color: string;
  animate: PathAnimationConfig | undefined;
};

export const Line = ({ points, color, animate }: Props) => {
  const { path } = useLinePath(points, {
    curveType: "natural",
  });

  return (
    <>
      <AnimatedPath
        path={path}
        strokeWidth={3}
        color={color}
        style="stroke"
        animate={animate}
      />
      <Scatter points={points} radius={3} color={color} animate={animate} />
    </>
  );
};
