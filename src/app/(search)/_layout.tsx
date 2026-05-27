import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "600",
        },
        headerShadowVisible: false,

        headerBackground: () => (
          <LinearGradient
            colors={["#0F172A", "#1E293B", "#6366F1"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
          />
        ),
      }}
    >
      <Stack.Screen name="search" options={{ title: "Search" }} />
    </Stack>
  );
}
