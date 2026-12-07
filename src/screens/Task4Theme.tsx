import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackBar from "../components/BackBar";
import Header from "../components/Header";
import Card from "../components/Card";
import Button from "../components/Button";
import theme from "../theme";

export default function Task4Theme({ onBack }: { onBack: () => void }) {
  return (
    <SafeAreaView style={styles.container}>
      <BackBar onBack={onBack} title="Task 4: Design tokens" />
      <Header title="Themed Header" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card title="Themed Card" body="Colours, padding and radius all come from theme.ts." />
        <Card title="Another Card" body="Change theme.primary once and every component updates." />
        <View>
          <Button label="Themed Button" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.medium },
});
