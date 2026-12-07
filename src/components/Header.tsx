import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "../theme";

export default function Header({ title }: { title: string }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
  },
  title: {
    color: theme.colors.white,
    fontSize: theme.fontSize.large,
    fontWeight: "700",
  },
});
