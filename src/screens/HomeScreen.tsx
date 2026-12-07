import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export type ScreenName = "home" | "task1" | "task2" | "task3" | "task4";

const ITEMS: { key: ScreenName; label: string }[] = [
  { key: "task1", label: "Task 1: ScrollView vs FlatList" },
  { key: "task2", label: "Task 2: Flexbox layout" },
  { key: "task3", label: "Task 3: Platform styling" },
  { key: "task4", label: "Task 4: Design tokens (theme.ts)" },
];

export default function HomeScreen({ onNavigate }: { onNavigate: (s: ScreenName) => void }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>React Native Practical</Text>
      <View style={styles.list}>
        {ITEMS.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={styles.button}
            onPress={() => onNavigate(item.key)}
          >
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1ec3cf6c", padding: 20 },
  title: { fontSize: 26, fontWeight: "800", marginVertical: 24 },
  list: { gap: 12 },
  button: { backgroundColor: "#111", padding: 18, borderRadius: 12 },
  label: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
