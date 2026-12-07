import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackBar from "../components/BackBar";

type Student = {
  name: string;
  matricNo: string;
  department: string;
  level: string;
  email: string;
};

// Replace these with your own details
const STUDENT: Student = {
  name: "Kingsley Chidindu Ike",
  matricNo: "24/1528",
  department: "Software Engineering",
  level: "300 Level",
  email: "chidindu@gmail.com",
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function StudentCard({ student }: { student: Student }) {
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.subtitle}>Student</Text>
        </View>
      </View>

      <InfoRow label="Matric No" value={student.matricNo} />
      <InfoRow label="Department" value={student.department} />
      <InfoRow label="Level" value={student.level} />
      <InfoRow label="Email" value={student.email} />
    </View>
  );
}

export default function Task3Card({ onBack }: { onBack: () => void }) {
  return (
    <SafeAreaView style={styles.container}>
      <BackBar onBack={onBack} title="Task 3: Platform styling" />
      <View style={styles.content}>
        <Text style={styles.platform}>Running on: {Platform.OS}</Text>
        <StudentCard student={STUDENT} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  content: { padding: 24 },
  platform: { fontSize: 16, fontWeight: "700", marginBottom: 16 },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#c8102e",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  name: { fontSize: 18, fontWeight: "700" },
  subtitle: { fontSize: 13, color: "#6b7280" },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ddd",
  },
  infoLabel: { fontSize: 14, color: "#6b7280" },
  infoValue: { fontSize: 14, fontWeight: "600" },
});