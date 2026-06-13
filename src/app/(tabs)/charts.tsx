import { ScrollView } from "react-native";
import { BarChart } from "@/components/ui/bar-chart";
import { Box } from "@/components/ui/box";

const DATA = [
  { month: "Jan", revenue: 42, costs: 30 },
  { month: "Fev", revenue: 58, costs: 35 },
  { month: "Mar", revenue: 51, costs: 28 },
];

export default function ChartsScreen() {
  return (
    <Box className="flex-1 bg-background-0">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <BarChart
          data={DATA}
          xKey="month"
          series={[
            { key: "revenue", label: "Revenu" },
            { key: "costs", label: "Couts" },
          ]}
          animate={true}
        />
      </ScrollView>
    </Box>
  );
}
