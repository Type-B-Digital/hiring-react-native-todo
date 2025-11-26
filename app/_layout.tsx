import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { Platform, StatusBar } from "react-native";
import Toast from "react-native-toast-message";
import "./global.css";

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "TT-Firs-Neue-Trial-Bold": require("../assets/fonts/TT-Firs-Neue-Trial-Bold.ttf"),
    "DMSans-Regular": require("../assets/fonts/DMSans-Regular.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="white"
        translucent={Platform.OS === "android" ? false : true}
      />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: Platform.OS === "android" ? "none" : "default",
        }}
      />
      <Toast />
    </>
  );
}
