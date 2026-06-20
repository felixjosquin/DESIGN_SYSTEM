import { DashPathEffect } from "@shopify/react-native-skia";
import { AnimatedPath, type StackedBarPath } from "victory-native";
import type { PathAnimationConfig } from "../../types";

type Props = {
  path: StackedBarPath;
  isDash: boolean;
  animate: PathAnimationConfig | undefined;
};

export const Bar = ({ path, isDash, animate }: Props) => (
  <>
    <AnimatedPath
      path={path.path}
      style="stroke"
      strokeWidth={2}
      color={path.color}
      animate={animate}
    >
      {isDash && <DashPathEffect intervals={[4, 4]} />}
    </AnimatedPath>
    <AnimatedPath
      path={path.path}
      style="fill"
      color={path.color}
      opacity={isDash ? 0.2 : 0.4}
      animate={animate}
    />
  </>
);
