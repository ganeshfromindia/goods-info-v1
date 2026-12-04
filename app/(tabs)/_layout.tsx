import { Tabs, useLocalSearchParams } from "expo-router";
import React, { useContext } from "react";
import { Colors } from "@/constants/Colors";
import { FontAwesome5 } from "@expo/vector-icons";
import { AuthContext } from "@/store/auth-context";
import LogoutButton from "../(pages)/logout";
import { Platform } from "react-native";

export default function TabLayout() {
  const { category } = useLocalSearchParams();
  const auth = useContext(AuthContext);
  const TabBarIcon = (props: { name: React.ComponentProps<typeof FontAwesome5>["name"]; color: string }) => (
    <FontAwesome5 size={18} style={{ marginBottom: 2 }} {...props} />
  );
  const commonScreenOptions = {
    headerShown: false,
    tabBarActiveTintColor: Colors.light.tint,
    tabBarInactiveTintColor: "#8299A0",
    tabBarStyle: { height: 90, paddingTop: 8, paddingBottom: 30, backgroundColor: "#FFFFFF", borderTopColor: "#E1ECEF", borderTopWidth: 1, elevation: 10 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: "700" as const, marginTop: 2 },
    headerStyle: { height: 90, backgroundColor: "#FFFFFF", borderBottomWidth: 10,          // Acts as your spacing height
          borderBottomColor: '#212121', },
    headerTintColor: "#183B45",
    headerTitleStyle: { fontWeight: "800" as const, fontSize: 17 },
    // height: Platform.OS === 'ios' ? 90 : 70, 
    // paddingBottom: Platform.OS === 'ios' ? 30 : 15, 
    
  };
  return (
    <Tabs backBehavior="fullHistory" screenOptions={commonScreenOptions}>
      {auth.role === "Admin" && <Tabs.Screen name="(dashboard)/admin/dashboardAdminScreen" options={{ headerShown: true, title: "Dashboard", tabBarIcon: ({ color }) => <TabBarIcon name="chart-line" color={color} />, headerRight: () => <LogoutButton /> }} />}
      {(auth.role === "Manufacturer" || auth.role === "Trader") && <Tabs.Screen name="(dashboard)/admin/dashboardAdminScreen" options={{ href: null }} />}
      {auth.role === "Manufacturer" && <Tabs.Screen name="(dashboard)/manufacturer/dashboardManufacturerScreen" options={{ headerShown: true, title: "My Profile", tabBarIcon: ({ color }) => <TabBarIcon name="user-md" color={color} />, headerRight: () => <LogoutButton /> }} />}
      {(auth.role === "Admin" || auth.role === "Trader") && <Tabs.Screen name="(dashboard)/manufacturer/dashboardManufacturerScreen" options={{ href: null }} />}
      {auth.role === "Trader" && <Tabs.Screen name="(dashboard)/trader/dashboardTraderScreen" options={{ headerShown: true, title: "My Profile", tabBarIcon: ({ color }) => <TabBarIcon name="user-md" color={color} />, headerRight: () => <LogoutButton /> }} />}
      {(auth.role === "Manufacturer" || auth.role === "Admin") && <Tabs.Screen name="(dashboard)/trader/dashboardTraderScreen" options={{ href: null }} />}
      {(auth.role === "Manufacturer" || auth.role === "Trader") && category == "api" && <Tabs.Screen name="(products)/api/list/ProductsList" options={{ headerShown: true, title: "API Products", tabBarIcon: ({ color }) => <TabBarIcon name="flask" color={color} />, headerRight: () => <LogoutButton /> }} />}
      {(auth.role === "Admin" || (auth.role === "Trader" && category == "pigments") || (auth.role === "Manufacturer" && category == "pigments")) && <Tabs.Screen name="(products)/api/list/ProductsList" options={{ title: "Products List", href: null }} />}
      {(auth.role === "Manufacturer" || auth.role === "Trader") && category == "pigments" && <Tabs.Screen name="(products)/pigments/list/ProductsList" options={{ headerShown: true, title: "Pigments", tabBarIcon: ({ color }) => <TabBarIcon name="capsules" color={color} />, headerRight: () => <LogoutButton /> }} />}
      {(auth.role === "Admin" || (auth.role === "Trader" && category == "api") || (auth.role === "Manufacturer" && category == "api")) && <Tabs.Screen name="(products)/pigments/list/ProductsList" options={{ href: null }} />}
      {auth.role === "Manufacturer" && <Tabs.Screen name="(traders)/list/TradersList" options={{ headerShown: true, title: "Traders", tabBarIcon: ({ color }) => <TabBarIcon name="users" color={color} />, headerRight: () => <LogoutButton />, href: { pathname: "/(tabs)/(traders)/list/TradersList", params: { category: category } } }} />}
      {(auth.role === "Admin" || auth.role === "Trader") && <Tabs.Screen name="(traders)/list/TradersList" options={{ href: null }} />}
      <Tabs.Screen name="(traders)/item/Trader" options={{ href: null }} />
      <Tabs.Screen name="(products)/api/item/Product" options={{ href: null }} />
      <Tabs.Screen name="(products)/pigments/item/Product" options={{ href: null }} />
    </Tabs>
  );
}
