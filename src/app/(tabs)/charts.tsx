import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { BarChart } from "@/components/ui/data-viz/BarChart";
import { PieChart } from "@/components/ui/data-viz/PieChart";

const MONTHS = [
  "Jan",
  "Fev",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "aout",
];

const DATA = MONTHS.map((month) => ({
  month,
  revenue: 30 + Math.random() * 40,
  costs: 30 + (Math.random() - 0.5) * 100,
  benefice: Math.random() > 0.2 ? Math.random() * 100 : null,
}));

export default function ChartsScreen() {
  const [data, setData] = useState(DATA);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    const id = setTimeout(() => {
      setData(
        data.map((d) => ({
          month: d.month,
          revenue: d.revenue + (Math.random() - 0.5) * 30,
          costs: d.costs + (Math.random() - 0.5) * 30,
          benefice:
            Math.random() > 0.1
              ? (d.benefice ?? 40) + (Math.random() - 0.5) * 30
              : null,
        })),
      );
    }, 2000);

    return () => clearTimeout(id);
  }, [data]);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <BarChart
        data={data}
        xKey="month"
        yBar={[
          {
            yKey: "revenue",
            color: "#4a4f41",
            dotted: false,
          },
          {
            yKey: "costs",
            color: "#6257d1",
            dotted: true,
          },
        ]}
        yLine={[
          {
            yKey: "benefice",
            color: "#3f723e",
          },
        ]}
      />

      <PieChart />
    </ScrollView>
  );
}
