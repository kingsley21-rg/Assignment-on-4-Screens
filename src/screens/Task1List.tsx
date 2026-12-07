import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackBar from "../components/BackBar";

type Item = { id: string; title: string };

const DATA: Item[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  title: `Item number ${i + 1}`,
}));

function Row({ title }: { title: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.avatar} />
      <Text style={styles.rowText}>{title}</Text>
    </View>
  );
}

export default function Task1List({ onBack }: { onBack: () => void }) {
  const [mode, setMode] = useState<"scroll" | "flat">("flat");
  const [renderMs, setRenderMs] = useState<number | null>(null);
  const startRef = useRef(Date.now());

  const switchMode = (m: "scroll" | "flat") => {
    startRef.current = Date.now();
    setRenderMs(null);
    setMode(m);
  };

  // runs after the new list has been mounted
  useEffect(() => {
    const id = setTimeout(() => setRenderMs(Date.now() - startRef.current), 0);
    return () => clearTimeout(id);
  }, [mode]);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <BackBar onBack={onBack} title="Task 1: List performance" />

      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggle, mode === "scroll" && styles.toggleActive]}
          onPress={() => switchMode("scroll")}
        >
          <Text style={[styles.toggleText, mode === "scroll" && styles.toggleTextActive]}>
            ScrollView
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggle, mode === "flat" && styles.toggleActive]}
          onPress={() => switchMode("flat")}
        >
          <Text style={[styles.toggleText, mode === "flat" && styles.toggleTextActive]}>
            FlatList
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.info}>
        {mode === "scroll" ? "ScrollView" : "FlatList"} · 1,000 items · mount time:{" "}
        {renderMs === null ? "..." : `${renderMs} ms`}
      </Text>
      <Text style={styles.hint}>
        Open the dev menu → Show Perf Monitor, then scroll fast and note the FPS.
      </Text>

      {mode === "scroll" ? (
        <ScrollView>
          {DATA.map((item) => (
            <Row key={item.id} title={item.title} />
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Row title={item.title} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  toggleRow: { flexDirection: "row", padding: 12, gap: 8 },
  toggle: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#111",
    alignItems: "center",
  },
  toggleActive: { backgroundColor: "#111" },
  toggleText: { color: "#111", fontWeight: "600" },
  toggleTextActive: { color: "#fff" },
  info: { paddingHorizontal: 12, fontWeight: "700" },
  hint: { paddingHorizontal: 12, paddingVertical: 6, color: "#6b7280", fontSize: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#c8102e", marginRight: 12 },
  rowText: { fontSize: 16 },
});
