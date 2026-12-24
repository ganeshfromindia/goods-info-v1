import React, { useEffect, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  BackHandler,
  Alert,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Link } from "expo-router";
import { FontAwesome5 } from "@expo/vector-icons";
import { AuthContext } from "@/store/auth-context";

const CategoriesScreen = () => {
  const auth = useContext(AuthContext);
  useEffect(() => {
    const onBackPress = () => {
      Alert.alert("Exit App", "Do you want to exit?", [
        { text: "Cancel", style: "cancel" },
        { text: "Exit", onPress: () => BackHandler.exitApp() },
      ]);
      return true;
    };
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );
    return () => subscription.remove();
  }, []);

  const categories = [
    {
      key: "api",
      title: "Active Pharmaceutical Ingredients",
      short: "APIs",
      description: "Explore and manage pharmaceutical ingredients",
      icon: "flask" as const,
      tint: "#E1F4F2",
    },
    {
      key: "pigments",
      title: "Pigments and Specialty Materials",
      short: "Pigments",
      description: "Browse speciality materials and product listings",
      icon: "capsules" as const,
      tint: "#EAF0FC",
    },
  ];
  const destination = (category: string) =>
    auth.role === "Manufacturer"
      ? {
          pathname:
            "/(tabs)/(dashboard)/manufacturer/dashboardManufacturerScreen" as const,
          params: { category },
        }
      : {
          pathname: "/(tabs)/(dashboard)/trader/dashboardTraderScreen" as const,
          params: { category },
        };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.brandMark}>
          <FontAwesome5 name="clinic-medical" size={22} color="#FFFFFF" />
        </View>
        <Text style={styles.eyebrow}>PHARMACEUTICAL MARKETPLACE</Text>
        <Text style={styles.heading}>
          Good to see you
          {auth.userName ? `, ${auth.userName.split(" ")[0]}` : ""}.
        </Text>
        <Text style={styles.subheading}>
          Choose a product category to continue.
        </Text>
        <View style={styles.trustRow}>
          <FontAwesome5 name="shield-alt" size={12} color="#BDE9E4" />
          <Text style={styles.trustText}>A trusted space for pharma trade</Text>
        </View>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your workspace</Text>
        <Text style={styles.sectionHint}>SELECT A CATEGORY</Text>
      </View>
      {categories.map((item) => (
        <Link key={item.key} href={destination(item.key)} asChild>
          <TouchableOpacity activeOpacity={0.86} style={styles.categoryCard}>
            <View style={[styles.iconTile, { backgroundColor: item.tint }]}>
              <FontAwesome5
                name={item.icon}
                size={23}
                color={item.key === "api" ? "#087F8C" : "#4769B2"}
              />
            </View>
            <View style={styles.cardCopy}>
              <Text style={styles.cardKicker}>{item.short.toUpperCase()}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
              <Text style={styles.openLabel}>
                OPEN CATEGORY{" "}
                <FontAwesome5 name="arrow-right" size={11} color="#087F8C" />
              </Text>
            </View>
            <FontAwesome5 name="chevron-right" size={14} color="#9BB0B6" />
          </TouchableOpacity>
        </Link>
      ))}
      <View style={styles.footer}>
        <FontAwesome5 name="check-circle" size={13} color="#16866F" />
        <Text style={styles.footerText}>
          Quality-focused pharmaceutical sourcing and discovery
        </Text>
      </View>
    </ScrollView>
  );
};
export default CategoriesScreen;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F3F8FA" },
  content: { paddingBottom: 32 },
  hero: {
    backgroundColor: "#075B66",
    paddingHorizontal: 24,
    paddingTop: 34,
    paddingBottom: 34,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  brandMark: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  eyebrow: {
    color: "#A9E1DB",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 27,
    lineHeight: 34,
    fontWeight: "800",
  },
  subheading: { color: "#D1E8E9", fontSize: 14, marginTop: 8 },
  trustRow: { flexDirection: "row", alignItems: "center", marginTop: 23 },
  trustText: {
    color: "#D1E8E9",
    fontSize: 12,
    marginLeft: 8,
    fontWeight: "600",
  },
  sectionHeader: {
    paddingHorizontal: 22,
    paddingTop: 27,
    paddingBottom: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#183B45" },
  sectionHint: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#8299A0",
  },
  categoryCard: {
    marginHorizontal: 18,
    marginTop: 10,
    padding: 17,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2ECEF",
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#173E48",
    shadowOpacity: 0.05,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 3 },
  },
  iconTile: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  cardCopy: { flex: 1, paddingRight: 8 },
  cardKicker: {
    color: "#087F8C",
    fontSize: 9,
    letterSpacing: 1.1,
    fontWeight: "800",
    marginBottom: 5,
  },
  cardTitle: { color: "#183B45", fontSize: 16, fontWeight: "800" },
  cardDescription: {
    color: "#718890",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  openLabel: {
    color: "#087F8C",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
    marginTop: 13,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    paddingHorizontal: 20,
  },
  footerText: {
    color: "#718890",
    fontSize: 11,
    marginLeft: 7,
    textAlign: "center",
  },
});
