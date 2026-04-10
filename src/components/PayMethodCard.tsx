import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, ReactNode, useState } from "react";
import { CashIcon } from "../assets/icons";
import { s, vs } from "react-native-size-matters";
import Ionicons from "@expo/vector-icons/Ionicons";


interface PayMethodCardProps {
  isSelected?: boolean;
  title: string;
  icon: ReactNode;
  onPress : ()=> void
}

const PayMethodCard: FC<PayMethodCardProps> = ({ isSelected = false, title,  icon, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {isSelected && (
        <View style={styles.checkMarkContainer}>
          <Ionicons name="checkmark" size={s(14)} color="#FFFFFF" />
        </View>
      )}
      <View style={[styles.card, isSelected && styles.selectedCard]}>
        {icon}
      </View>
      <Text style={styles.label}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PayMethodCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F0F5FA",
    borderRadius: s(10),
    width: s(85),
    height: vs(72),
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: s(14),
    color: "#464E57",
    textAlign: "center",
    marginTop: vs(4),
  },
  container: {
    width: s(85),
  },
  selectedCard: {
    borderWidth: 1,
    borderColor: "#FF7622",
    backgroundColor: "#FFFFFF",
  },
  checkMarkContainer: {
    width: s(24),
    height: s(24),
    borderRadius: s(12),
    borderWidth: s(2),
    borderColor: "#ffffff",
    backgroundColor: "#FF7622",
    position: "absolute",
    zIndex: 1,
    top: s(-8),
    right: s(-8),

    justifyContent: "center",
    alignItems: "center",
  },
});
