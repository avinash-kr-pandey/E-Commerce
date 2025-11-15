import Banner from "@/src/components/Home/Banner";
import Tabs from "@/src/components/Home/Tabs";
import { ScrollView } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#282c34", }}>
      {/* <HomeHeader /> */}

      <Banner />
      <Tabs />

    </ScrollView>
  );
}
