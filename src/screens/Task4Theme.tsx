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
      <Header title="Campus Hub" />
<ScrollView contentContainerStyle={styles.content}>
  <Card
    title="Today's Timetable"
    body="SEN 313 at 10:00 AM, Lab Session at 1:00 PM, Study Group at 4:30 PM."
  />
  <Card
    title="Upcoming Deadline"
    body="Mobile app practical is due on Friday. Push to GitHub before submitting."
  />
  <Card
    title="Library Reminder"
    body="Return your borrowed books by the end of the week to avoid late fees."
  />
  <View>
    <Button label="View Full Schedule" />
  </View>
</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.medium },
});
