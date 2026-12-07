import React from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const HERO_IMAGE = require("../../assets/hero.png");

const TABS = [
  { label: "Home", icon: "grid-outline" },
  { label: "Energy", icon: "flash-outline" },
  { label: "Invest", icon: "leaf-outline" },
  { label: "Feed", icon: "newspaper-outline" },
] as const;

export default function Task2Layout({ onBack }: { onBack: () => void }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>5.041% aggregated increase</Text>
        </View>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerLabel}>Total investment</Text>
            <Text style={styles.headerAmount}>$4,251.56</Text>
          </View>
          <Ionicons name="cash-outline" size={56} color="#f5c542" />
        </View>
      </View>

      {/* SCROLLABLE BODY */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground source={HERO_IMAGE} style={styles.hero} imageStyle={styles.heroImage}>
          {/* back button returns to the menu */}
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.heroTitle}>.</Text>
        </ImageBackground>

        <Text style={styles.paragraph}>
          Power plants release huge amounts of steam and emissions into the air every
  day.
        </Text>
        <Text style={styles.paragraph}>
          Each investment is split across solar farms, wind projects and energy
  storage. Returns vary by project, with some paying out in as little as three
  months and others over nine months or longer.
        </Text>
        <Text style={styles.paragraph}>Your total investment updates as projects perform. Check the Invest tab to
  see active positions, available stocks and your overall percentage increase
  over time.</Text>
      </ScrollView>

      {/* FIXED FOOTER */}
      <View style={styles.footer}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab.label} style={styles.tab}>
            <Ionicons name={tab.icon} size={22} color="#fff" />
            <Text style={styles.tabLabel}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#0d1110",
  width: "100%",
  maxWidth: 480,
  alignSelf: "center",
},
  header: { margin: 12, padding: 14, borderRadius: 16, backgroundColor: "#243530" },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: "#3a5249",
    marginBottom: 10,
  },
  badgeText: { color: "#9fe2b5", fontSize: 10 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  headerLabel: { color: "#cfd8d4", fontSize: 12 },
  headerAmount: { color: "#fff", fontSize: 22, fontWeight: "700" },

  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 12, paddingBottom: 16 },
  hero: {
  height: 520,
  width: "100%",
  alignSelf: "stretch",
  justifyContent: "space-between",
  padding: 16,
  borderRadius: 28,
  overflow: "hidden",
},
heroImage: { borderRadius: 28, resizeMode: "cover" },
  
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroTitle: { color: "#fff", fontSize: 38, fontWeight: "800", lineHeight: 44 },
  paragraph: { color: "#cfd8d4", fontSize: 16, marginTop: 16 },

  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "#141a18",
  },
  tab: { alignItems: "center" },
  tabLabel: { color: "#fff", fontSize: 11, marginTop: 4 },
});
