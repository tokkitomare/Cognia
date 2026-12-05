import { View } from "react-native";
import "../global.css";

import { Stack, useSegments } from "expo-router";
// import { AuthProvider } from "@/contexts/AuthContext";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

import NavBar from "@/components/NavBar";
import BottomNavBar from "@/components/BottomNavBar";

function RootContent() {
  const segments = useSegments();
  const insets = useSafeAreaInsets();

  const hiddenRoutes = ["search"];

  const hideNavBar = segments.some(segment =>
    hiddenRoutes.includes(segment)
  );

  return (
    <View className="flex-1 bg-gradient-dark">
      {!hideNavBar && <NavBar />}

      <View className="flex-1">
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: "transparent",
            },
          }}
        />
      </View>

      <View style={{ paddingBottom: insets.bottom }}>
        <BottomNavBar />
      </View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* <AuthProvider> */}
        <RootContent />
      {/* </AuthProvider> */}
    </SafeAreaProvider>
  );
}