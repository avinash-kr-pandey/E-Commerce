import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function HomeHeader() {
  return (
    <View style={styles.container}>
      {/* LEFT MENU ICON */}
      <Ionicons name="menu" size={28} color="white" />

      {/* CENTER TITLE */}
      <Text style={styles.title}>Stylinx</Text>

      {/* RIGHT NOTIFICATION + DOT */}
      <View style={{ position: "relative" }}>
        <Ionicons name="notifications-outline" size={26} color="white" />
        <View style={styles.redDot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#282c34", // dark header
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },

  redDot: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: "#ff4d71",
    position: "absolute",
    top: -2,
    right: -2,
  },
});
