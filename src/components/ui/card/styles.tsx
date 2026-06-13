import { tva } from "@gluestack-ui/utils/nativewind-utils";

export const cardStyle = tva({
  base: "",
  variants: {
    size: {
      sm: "rounded p-3",
      md: "rounded-md p-4",
      lg: "rounded-xl p-6",
    },
    variant: {
      elevated: "bg-background-0",
      outline: "border border-outline-200",
      ghost: "rounded-none",
      filled: "bg-background-50",
    },
  },
});
