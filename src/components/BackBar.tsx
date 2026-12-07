import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BackBar({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <TouchableOpacity style={styles.bar} onPress={onBack}>
      <Text style={styles.back}>‹ Menu</Text>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#111",
  },
  back: { color: "#fff", fontSize: 16, marginRight: 16 },
  title: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
