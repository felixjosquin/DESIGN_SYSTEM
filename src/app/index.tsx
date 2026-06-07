import { Bell, Search, Star, VectorSquare } from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, BadgeIcon, BadgeText } from "@/components/ui/badge";
import { Box } from "@/components/ui/box";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
const PALETTES = [
  "primary",
  "secondary",
  "tertiary",
  "error",
  "success",
  "warning",
  "info",
] as const;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <VStack space="md">
      <Heading size="lg" className="text-typography-900">
        {title}
      </Heading>
      {children}
    </VStack>
  );
}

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

function Palette({ role }: { role: (typeof PALETTES)[number] }) {
  return (
    <VStack space="xs">
      <Text size="sm" bold className="capitalize text-typography-700">
        {role}
      </Text>
      <HStack space="sm" className="flex-wrap">
        {SHADES.map((shade) => (
          <Swatch
            key={shade}
            token={`bg-${role}-${shade}`}
            label={`${shade}`}
          />
        ))}
      </HStack>
    </VStack>
  );
}

export default function Showcase() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Box className="flex-1 bg-background-0">
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 48, gap: 32 }}
        >
          {/* Header */}
          <HStack className="items-start justify-between">
            <VStack space="xs" className="flex-1 pr-3">
              <Heading size="3xl" className="text-typography-900">
                Design System
              </Heading>
              <Text size="sm" className="text-typography-500">
                Basé sur gluestack-ui · brand Corail/Rose
              </Text>
            </VStack>
            <Button
              variant="outline"
              action="secondary"
              size="sm"
              onPress={toggleColorScheme}
            >
              <ButtonText>{isDark ? "Light" : "Dark"}</ButtonText>
            </Button>
          </HStack>

          {/* Couleurs */}
          <Section title="Couleurs">
            <VStack space="lg">
              {PALETTES.map((role) => (
                <Palette key={role} role={role} />
              ))}
            </VStack>
          </Section>

          {/* Typographie */}
          <Section title="Typographie">
            <VStack space="sm">
              <Heading size="3xl" className="text-typography-900">
                Heading 3xl
              </Heading>
              <Heading size="2xl" className="text-typography-900">
                Heading 2xl
              </Heading>
              <Heading size="xl" className="text-typography-900">
                Heading xl
              </Heading>
              <Text size="lg" className="text-typography-800">
                Body large — texte de paragraphe lisible.
              </Text>
              <Text size="md" className="text-typography-700">
                Body medium — texte par défaut du système.
              </Text>
              <Text size="sm" className="text-typography-500">
                Caption small — métadonnées discrètes.
              </Text>
              <Text size="md" bold className="text-typography-900">
                Texte gras
              </Text>
              <Text size="md" italic className="text-typography-700">
                Texte italique
              </Text>
            </VStack>
          </Section>

          {/* Boutons */}
          <Section title="Boutons">
            <VStack space="md">
              <HStack space="sm" className="flex-wrap items-center">
                <Button action="primary">
                  <ButtonText>Primary</ButtonText>
                </Button>
                <Button action="secondary">
                  <ButtonText>Secondary</ButtonText>
                </Button>
                <Button action="negative">
                  <ButtonText>Negative</ButtonText>
                </Button>
              </HStack>
              <HStack space="sm" className="flex-wrap items-center">
                <Button variant="outline" action="primary">
                  <ButtonText>Outline</ButtonText>
                </Button>
                <Button variant="link" action="primary">
                  <ButtonText>Link</ButtonText>
                </Button>
                <Button action="primary">
                  <ButtonIcon as={Star} className="mr-1" />
                  <ButtonText>Avec icône</ButtonText>
                </Button>
              </HStack>
              <HStack space="sm" className="flex-wrap items-center">
                <Button size="xs" action="primary">
                  <ButtonText>xs</ButtonText>
                </Button>
                <Button size="sm" action="primary">
                  <ButtonText>sm</ButtonText>
                </Button>
                <Button size="md" action="primary">
                  <ButtonText>md</ButtonText>
                </Button>
                <Button size="lg" action="primary">
                  <ButtonText>lg</ButtonText>
                </Button>
              </HStack>
            </VStack>
          </Section>

          {/* Champs */}
          <Section title="Champs de saisie">
            <VStack space="md">
              <Input variant="outline">
                <InputField placeholder="Outline input" />
              </Input>
              <Input variant="rounded">
                <InputSlot className="pl-3">
                  <InputIcon as={Search} />
                </InputSlot>
                <InputField placeholder="Rechercher…" />
              </Input>
              <Input variant="underlined">
                <InputField placeholder="Underlined input" />
              </Input>
            </VStack>
          </Section>
          {/* Icons */}
          <Icon as={VectorSquare} />

          {/* Badges */}
          <Section title="Badges">
            <HStack space="sm" className="flex-wrap items-center">
              <Badge action="success">
                <BadgeText>Success</BadgeText>
                <BadgeIcon as={VectorSquare} className="ml-1" />
              </Badge>
              <Badge action="warning">
                <BadgeText>Warning</BadgeText>
              </Badge>
              <Badge action="error">
                <BadgeText>Error</BadgeText>
              </Badge>
              <Badge action="info">
                <BadgeText>Info</BadgeText>
              </Badge>
              <Badge action="muted" variant="outline">
                <BadgeText>Muted</BadgeText>
              </Badge>
              {/* Badge de marque (couleur primary) */}
              <Badge className="bg-primary-500">
                <BadgeIcon as={Star} className="ml-1 text-typography-0" />
                <BadgeText className="text-typography-0">Brand</BadgeText>
              </Badge>
            </HStack>
          </Section>

          {/* Cartes */}
          <Section title="Cartes">
            <VStack space="md">
              <Card variant="elevated" className="bg-background-50">
                <VStack space="sm">
                  <HStack space="sm" className="items-center">
                    <Icon as={Bell} className="text-primary-600" />
                    <Heading size="md" className="text-typography-900">
                      Carte elevated
                    </Heading>
                  </HStack>
                  <Text size="sm" className="text-typography-600">
                    Un conteneur de contenu avec ombre/élévation. Idéal pour
                    regrouper des informations liées.
                  </Text>
                  <Button size="sm" action="primary" className="self-start">
                    <ButtonText>Action</ButtonText>
                  </Button>
                </VStack>
              </Card>
              <Card variant="outline">
                <VStack space="xs">
                  <Heading size="md" className="text-typography-900">
                    Carte outline
                  </Heading>
                  <Text size="sm" className="text-typography-600">
                    Variante avec bordure, sans ombre.
                  </Text>
                </VStack>
              </Card>
            </VStack>
          </Section>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}
