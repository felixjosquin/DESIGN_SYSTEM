import type { LucideIcon } from "lucide-react-native";
import * as LucideIcons from "lucide-react-native";
import { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Icon, UIIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

const ICON_NAMES = [
  "Activity",
  "AlertCircle",
  "AlertTriangle",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "Award",
  "BarChart",
  "Bell",
  "Bookmark",
  "Calendar",
  "Camera",
  "Check",
  "CheckCircle",
  "ChevronDown",
  "ChevronLeft",
  "ChevronRight",
  "ChevronUp",
  "Circle",
  "Clock",
  "Cloud",
  "Code",
  "Copy",
  "Cpu",
  "CreditCard",
  "Database",
  "Delete",
  "Download",
  "Edit",
  "ExternalLink",
  "Eye",
  "EyeOff",
  "File",
  "FileText",
  "Filter",
  "Flag",
  "Folder",
  "Globe",
  "Grid",
  "Heart",
  "HelpCircle",
  "Home",
  "Image",
  "Info",
  "Layers",
  "Layout",
  "Link",
  "List",
  "Lock",
  "LogIn",
  "LogOut",
  "Mail",
  "Map",
  "MapPin",
  "Menu",
  "MessageCircle",
  "MessageSquare",
  "Minus",
  "Moon",
  "MoreHorizontal",
  "MoreVertical",
  "Music",
  "Package",
  "Paperclip",
  "Pause",
  "Phone",
  "Play",
  "Plus",
  "Power",
  "RefreshCw",
  "Search",
  "Send",
  "Settings",
  "Share",
  "Shield",
  "ShoppingCart",
  "Slash",
  "Sliders",
  "Smartphone",
  "Square",
  "Star",
  "Sun",
  "Trash",
  "Trash2",
  "TrendingUp",
  "Upload",
  "User",
  "UserCheck",
  "UserPlus",
  "Users",
  "Video",
  "Wifi",
  "X",
  "XCircle",
  "ZoomIn",
  "ZoomOut",
] as const;

const SIZES = [16, 20, 24, 32] as const;

export default function IconsScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Box className="flex-1 bg-background-0">
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 48, gap: 32 }}
      >
        <Heading size="2xl" className="text-typography-900">
          Icônes
        </Heading>

        {selected && (
          <Box className="gap-4 rounded-xl border border-primary-200 bg-primary-50 p-4">
            <HStack className="items-center justify-between">
              <UIIcon
                as={
                  (LucideIcons as unknown as Record<string, LucideIcon>)[
                    selected
                  ]
                }
                className="text-primary-500"
                // size="2xl"
                width={40}
                height={40}
              />
              <Text size="sm" bold className="text-typography-900">
                {selected}
              </Text>
            </HStack>
            <HStack className="items-end justify-end gap-4">
              {SIZES.map((s) => (
                <VStack key={s} className="items-center gap-1">
                  <Icon
                    as={
                      (LucideIcons as unknown as Record<string, LucideIcon>)[
                        selected
                      ]
                    }
                    className="text-typography-700"
                    style={{ width: s, height: s }}
                  />
                  <Text size="2xs" className="text-typography-400">
                    {s}
                  </Text>
                </VStack>
              ))}
            </HStack>
          </Box>
        )}

        <VStack space="sm">
          <Text size="sm" className="text-typography-500">
            {ICON_NAMES.length} icônes · appuie pour prévisualiser
          </Text>
          <Box className="flex-row flex-wrap gap-2">
            {ICON_NAMES.map((name) => {
              const IconComp = (
                LucideIcons as unknown as Record<string, LucideIcon>
              )[name];
              if (!IconComp) return null;
              const isActive = selected === name;
              return (
                <TouchableOpacity
                  key={name}
                  onPress={() => setSelected(isActive ? null : name)}
                  className={`items-center justify-center rounded-lg border p-3 ${
                    isActive
                      ? "border-primary-400 bg-primary-50"
                      : "border-outline-200 bg-background-50"
                  }`}
                  style={{ width: 64 }}
                >
                  <VStack className="items-center" space="xs">
                    <Icon
                      as={IconComp}
                      className={
                        isActive ? "text-primary-600" : "text-typography-700"
                      }
                    />
                    <Text
                      size="2xs"
                      className={
                        isActive
                          ? "text-center text-primary-600"
                          : "text-typography-400 text-center"
                      }
                      numberOfLines={1}
                    >
                      {name}
                    </Text>
                  </VStack>
                </TouchableOpacity>
              );
            })}
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
