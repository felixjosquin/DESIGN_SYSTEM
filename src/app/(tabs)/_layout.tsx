import { Tabs } from "expo-router";
import {
  BarChart2,
  Grid2X2,
  Moon,
  Palette,
  Shapes,
  Sun,
} from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { Platform, Pressable } from "react-native";
import { Icon } from "@/components/ui/icon";
import { COLORS_THEME } from "@/design-system";

const useTheme = () => {
  const { colorScheme } = useColorScheme();

  return colorScheme ?? "light";
};

const useThemeColors = () => {
  const theme = useTheme();

  return COLORS_THEME[theme];
};

export default function TabsLayout() {
  const { toggleColorScheme } = useColorScheme();
  const theme = useTheme();

  const { background, typography, outline, primary } = useThemeColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: background[0] },
        headerTintColor: typography[950],
        headerShadowVisible: false,
        headerRight: () => (
          <Pressable
            onPress={toggleColorScheme}
            style={{ marginRight: 16, padding: 4 }}
            hitSlop={8}
          >
            <Icon
              as={theme === "light" ? Sun : Moon}
              className="text-typography-950"
            />
          </Pressable>
        ),
        tabBarActiveTintColor: primary[500],
        tabBarInactiveTintColor: typography[400],
        tabBarStyle: {
          backgroundColor: background[0],
          borderTopColor: outline[200],
          borderTopWidth: 1,
          paddingBottom: Platform.OS === "ios" ? 0 : 8,
          height: Platform.OS === "ios" ? 80 : 64,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginBottom: Platform.OS === "ios" ? 0 : 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "UI",
          tabBarIcon: ({ color, size }) => (
            <Icon as={Shapes} color={color as string} size={size as never} />
          ),
        }}
      />
      <Tabs.Screen
        name="colors"
        options={{
          title: "Couleurs",
          tabBarIcon: ({ color, size }) => (
            <Icon as={Palette} color={color as string} size={size as never} />
          ),
        }}
      />
      <Tabs.Screen
        name="icons"
        options={{
          title: "Icônes",
          tabBarIcon: ({ color, size }) => (
            <Icon as={Grid2X2} color={color as string} size={size as never} />
          ),
        }}
      />

      <Tabs.Screen
        name="charts"
        options={{
          title: "Charts",
          tabBarIcon: ({ color, size }) => (
            <BarChart2 color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
