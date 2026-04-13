import {
  TextInput,
  TextInputProps,
  StyleSheet,
  View,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { vs } from "react-native-size-matters";
import { PasswordIcon, SecureIcon } from "../assets/icons";

type Props = TextInputProps & {
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
};

const TextField: React.FC<Props> = ({
  leftIcon,
  isPassword,
  ...props
}) => {
  const [secure, setSecure] = useState(isPassword);

  return (
    <View style={styles.container}>
      {/* Left Icon */}
      {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

      {/* Input */}
      <TextInput
        style={styles.input}
        secureTextEntry={secure}
        {...props}
        placeholderTextColor={"#676767"}
      />

      {/* Toggle Password */}
      {isPassword && (
        <TouchableOpacity onPress={() => setSecure(!secure)}>
          <View style={styles.icon }>
            {<SecureIcon/>}
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TextField;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#A8A8A9",
    borderRadius: 10,
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    height: vs(40),
  },
  icon: {
    marginHorizontal: 5,
  },
});