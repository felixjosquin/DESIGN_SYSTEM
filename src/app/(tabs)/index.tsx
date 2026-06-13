import { Bell, Search, Star } from "lucide-react-native";
import { ScrollView } from "react-native";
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

export default function ComponentsScreen() {
  return (
    <Box className="flex-1 bg-background-0">
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 48, gap: 32 }}
      >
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

        <Section title="Badges">
          <HStack space="sm" className="flex-wrap items-center">
            <Badge action="success">
              <BadgeText>Success</BadgeText>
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
            <Badge className="bg-primary-500">
              <BadgeText className="text-typography-0">Brand</BadgeText>
              <BadgeIcon as={Star} className="ml-1 text-typography-0" />
            </Badge>
          </HStack>
        </Section>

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
                  Un conteneur de contenu avec ombre/élévation.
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
    </Box>
  );
}
