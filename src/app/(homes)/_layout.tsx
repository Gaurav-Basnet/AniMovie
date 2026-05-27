import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs, router } from "expo-router";
import React from "react";
import { Platform, TouchableOpacity } from "react-native";
import Colors from "../../constants/Colors";
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerRight: () => (
          <TouchableOpacity
            onPress={() => {
              router.push("/search");
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
            style={{
              marginRight: 16,
              padding: 4,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="search" size={24} color={Colors.text} />
          </TouchableOpacity>
        ),
        // HEADER
        headerBackground: () => (
          <LinearGradient
            colors={["#0F172A", "#1E293B", "#6366F1"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
          />
        ),

        headerTitleStyle: {
          color: Colors.text,
          fontWeight: "700",
          fontSize: 20,
        },

        // TAB BAR
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,

        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 0,

          // Android Shadow
          elevation: 20,

          // iOS Shadow
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: -5,
          },
          shadowOpacity: 0.15,
          shadowRadius: 10,

          height: Platform.OS === "ios" ? 90 : 75,
          paddingBottom: Platform.OS === "ios" ? 20 : 10,
          paddingTop: 10,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
