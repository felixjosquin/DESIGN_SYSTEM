import { Stack } from "expo-router";
import { LogBox } from "react-native";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";
import { SafeAreaView } from "react-native-safe-area-context";

// Warning émis par victory-native (lib tierce) via react-native-skia, non corrigeable côté projet.
LogBox.ignoreLogs(["SkPath.addRect() is deprecated"]);

export default function RootLayout() {
  return (
    <GluestackUIProvider>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </SafeAreaView>
    </GluestackUIProvider>
  );
}
