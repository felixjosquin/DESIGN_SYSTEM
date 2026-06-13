import { ScrollView } from "react-native";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { COLOR_ROLES, type ColorRole, SHADES } from "@/design-system";

function Swatch({ token, label }: { token: string; label: string }) {
  return (
    <VStack className="items-center" space="xs">
      <Box
        className={`h-9 w-9 rounded-md border border-outline-200 ${token}`}
      />
      <Text size="2xs" className="text-typography-500">
        {label}
      </Text>
    </VStack>
  );
}

function Palette({ role }: { role: ColorRole }) {
  return (
    <VStack space="xs">
      <Text size="sm" bold className="capitalize">
        {role}
      </Text>
      <HStack space="sm" className="flex-wrap">
        {SHADES.map((shade) => (
          <Swatch
            key={shade}
            token={`bg-${role}-${shade}`}
            label={shade.toString()}
          />
        ))}
      </HStack>
    </VStack>
  );
}

export default function ColorsScreen() {
  return (
    <Box className="flex-1 bg-background-0">
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 48, gap: 32 }}
      >
        <Heading size="2xl" bold>
          Couleurs & Spacing
        </Heading>

        <VStack space="lg">
          <Heading size="lg" bold>
            Palettes
          </Heading>
          {COLOR_ROLES.map((role) => (
            <Palette key={role} role={role} />
          ))}
        </VStack>
      </ScrollView>
    </Box>
  );
}
