import { Tabs } from "expo-router";
import { Image } from "react-native";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => (
            <Image
              source={require("../../assets/icons/home.png")}
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Results"
        options={{
          title: "Results",
          tabBarIcon: () => (
            <Image
              source={require("../../assets/icons/results.png")}
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="option"
        options={{
          title: "ambot unsa",
          tabBarIcon: () => (
            <Image
              source={require("../../assets/icons/option.png")}
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="review"
        options={{
          href: null, // 👈 hides from tab bar
        }}
      />
      <Tabs.Screen
        name="PracticeTest"
        options={{
          href: null, // 👈 hides from tab bar
        }}
      />
    </Tabs>
  );
}
