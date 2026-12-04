import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import AuthForm from "./AuthForm";

function AuthContent() {
  return (
    <View style={styles.container}>
      <View style={styles.brandHeader}>
        <View style={styles.logo}><FontAwesome5 name="clinic-medical" size={23} color="#FFFFFF" /></View>
        <Text style={styles.brand}>PharmaConnect</Text>
        <Text style={styles.tagline}>A smarter pharmaceutical marketplace</Text>
      </View>
      <View style={styles.formArea}>
        <AuthForm />
      </View>
      <Text style={styles.footer}>SECURE  •  VERIFIED  •  CONNECTED</Text>
    </View>
  );
}
export default AuthContent;

const styles = StyleSheet.create({
  container: { flex: 1, width: "100%", backgroundColor: "#F3F8FA", justifyContent: "center", paddingHorizontal: 18, paddingTop: 26, paddingBottom: 16 },
  brandHeader: { alignItems: "center", marginBottom: 20 },
  logo: { width: 54, height: 54, borderRadius: 18, backgroundColor: "#087F8C", alignItems: "center", justifyContent: "center", marginBottom: 11, elevation: 3 },
  brand: { color: "#075B66", fontSize: 24, fontWeight: "800", letterSpacing: 0.2 },
  tagline: { color: "#718890", fontSize: 12, marginTop: 5 },
  formArea: { width: "100%", alignSelf: "center", maxWidth: 520 },
  footer: { textAlign: "center", color: "#9AAEB4", fontSize: 9, fontWeight: "800", letterSpacing: 1.5, marginTop: 20 },
});
