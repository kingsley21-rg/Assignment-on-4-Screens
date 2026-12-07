import React, { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen, { ScreenName } from "./src/screens/HomeScreen";
import Task1List from "./src/screens/Task1List";
import Task2Layout from "./src/screens/Task2Layout";
import Task3Card from "./src/screens/Task3Card";
import Task4Theme from "./src/screens/Task4Theme";

export default function App() {
  const [screen, setScreen] = useState<ScreenName>("home");
  const goHome = () => setScreen("home");

  return (
    <SafeAreaProvider>
      {screen === "home" && <HomeScreen onNavigate={setScreen} />}
      {screen === "task1" && <Task1List onBack={goHome} />}
      {screen === "task2" && <Task2Layout onBack={goHome} />}
      {screen === "task3" && <Task3Card onBack={goHome} />}
      {screen === "task4" && <Task4Theme onBack={goHome} />}
    </SafeAreaProvider>
  );
}
