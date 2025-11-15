import HomeHeader from "@/src/components/common/HomeHeader";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function TabLayout() {
  return (
    <View style={styles.container}>
      
      {/* 🔥 Global Header — visible on ALL tabs */}
      <HomeHeader />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#fff",
          tabBarInactiveTintColor: "#6B7280",
          tabBarStyle: styles.tabBar,
        }}
      >
        {/* 1️⃣ Home */}
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={28}
                color={color}
              />
            ),
          }}
        />

        {/* 2️⃣ Search */}
        <Tabs.Screen
          name="search"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "search" : "search-outline"}
                size={28}
                color={color}
              />
            ),
          }}
        />

        {/* 3️⃣ Cart */}
        <Tabs.Screen
          name="cart"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "bag-handle" : "bag-handle-outline"}
                size={28}
                color={color}
              />
            ),
          }}
        />

        {/* 4️⃣ Profile */}
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={28}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40, 
    // paddingBottom: 10, 
    // paddingHorizontal: 12,

  },

  tabBar: {
    // height: 80,
    borderTopWidth: 0,
    position: "absolute",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: 20,
    paddingTop: 10,
    marginHorizontal: 10,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    // shadowRadius: 8,
    elevation: 10,
  },
});
