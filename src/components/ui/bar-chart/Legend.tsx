import React from "react"
import { View, Text, StyleSheet } from "react-native"
import type { LegendPosition } from "./types"

type LegendEntry = {
  label: string
  color: string
}

type LegendProps = {
  entries: LegendEntry[]
  position: LegendPosition
}

export function Legend({ entries, position }: LegendProps) {
  if (position === "none") return null

  const isColumn = position === "left"

  return (
    <View style={[styles.container, isColumn ? styles.column : styles.row]}>
      {entries.map((entry) => (
        <View key={entry.label} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: entry.color }]} />
          <Text style={styles.label}>{entry.label}</Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexWrap: "wrap",
    gap: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  column: {
    flexDirection: "column",
    alignItems: "flex-start",
    paddingRight: 8,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: 11,
    color: "#737373",
  },
})
