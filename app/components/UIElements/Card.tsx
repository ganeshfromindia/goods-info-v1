import React from "react";
import { StyleSheet, View } from "react-native";

const Card = (props: any) => (
  <View style={[styles.card, props.cardProduct && styles.cardProduct, props.center && styles.center, props.style]}>
    {props.children}
  </View>
);
export default Card;

const styles = StyleSheet.create({
  cardProduct: { backgroundColor: "transparent", paddingTop: 18, paddingBottom: 20 },
  card: {
    position: "relative",
    margin: 0,
    backgroundColor: "#FFFFFF",
    borderColor: "#E1ECEF",
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    overflow: "visible",
    elevation: 2,
    shadowColor: "#173E48",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  center: { justifyContent: "center", alignItems: "center" },
});
