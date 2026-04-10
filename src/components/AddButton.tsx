import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import AntDesign from "@expo/vector-icons/AntDesign";

interface ButtonProps {
  isFill: Boolean;
  showIcon: Boolean;
  color: string;
  btnText: string
}
const AddButton: FC<ButtonProps> = ({
  isFill = false,
  color = "",
  showIcon = false,
  btnText = ""
}) => {
  return (
    <TouchableOpacity
      style={{
        borderColor: "#F0F5FA",
        borderWidth: s(2),
        backgroundColor: color,
        borderRadius: s(10),
        paddingVertical: vs(22),
        justifyContent: "center",
        alignItems: "center",
        marginTop: 15,
        flexDirection: "row",
        gap: 8,
      }}
    >
      {showIcon && <AntDesign name="plus" size={18} color="#FF7622" />}
      <Text style={{ color: isFill ? "#FFFFFF" : "#FF7622", fontSize: s(14), fontWeight: "bold" }}>
        {btnText}
      </Text>
    </TouchableOpacity>
  );
};

export default AddButton;

const styles = StyleSheet.create({});
