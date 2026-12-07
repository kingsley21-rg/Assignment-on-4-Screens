import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "../theme";

export default function Card({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.medium,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.medium,
    fontWeight: "700",
    marginBottom: theme.spacing.small,
  },
  body: { color: theme.colors.muted, fontSize: theme.fontSize.small },
});
