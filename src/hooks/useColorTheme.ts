import { COLORS_THEME } from "@/design-system";
import { useTheme } from "./useTheme";

export const useColorTheme = () => {
  const theme = useTheme();

  return COLORS_THEME[theme];
};
