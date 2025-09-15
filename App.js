import React, { useState } from "react";
import { SafeAreaView, View, Text, Button, StyleSheet } from "react-native";

// Import components
import MiniForm from ./components/MiniForm;
import ContentCreator from ./components/ContentCreator;
import ClickerGame from ./components/ClickerGame;
import Login from ./components/Login;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // track login status
  const [activeScreen, setActiveScreen] = useState("home");

  // If not logged in → show only Login screen
  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <Login onLoginSuccess={() => setIsLoggedIn(true)} />
      </SafeAreaView>
    );
  }

  // After login → show menu & other components
  const renderScreen = () => {
    switch (activeScreen) {
      case "form":
        return <MiniForm />;
      case "creator":
        return <ContentCreator />;
      case "game":
        return <ClickerGame />;
      default:
        return (
          <View style={styles.home}>
            <Text style={styles.title}>Welcome! Pick a feature:</Text>
            <Button title="Mini Form" onPress={() => setActiveScreen("form")} />
            <Button title="Content Creator" onPress={() => setActiveScreen("creator")} />
            <Button title="Clicker Game" onPress={() => setActiveScreen("game")} />
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderScreen()}
      {activeScreen !== "home" && (
        <Button title="Back to Home" onPress={() => setActiveScreen("home")} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
    justifyContent: "center",
    padding: 20,
  },
  home: {
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
});
