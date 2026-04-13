import {
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";
import TextField from "../../components/TextField";
import { SecureIcon, UserIcon, PasswordIcon, GoogleIcon, AppleIcon, FacebookIcon } from "../../assets/icons";
import SocialIcon from "../../components/SocialIcon";
import AntDesign from '@expo/vector-icons/AntDesign';

const AuthScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.textContainer}>Welcome</Text>
        <Text style={styles.textContainer}>Back!</Text>
      </View>
      <View style={styles.textFieldContainer}>
        <TextField
          value={email}
          onChangeText={(e) => setEmail(e)}
          placeholder="Username or Email"
          leftIcon={<UserIcon />}
        />
        <TextField
          value={password}
          onChangeText={(e) => setPassword(e)}
          placeholder="Password"
          secureTextEntry={true}
          leftIcon={<PasswordIcon />}
          isPassword
        />
      </View>
      <Text style={{ textAlign: "right", marginTop: 8, color: "#F83758" }}>
        Forgot Password?
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: "#F83758",
          padding: 20,
          borderRadius: 4,
          marginTop: 30,
        }}
      >
        <Text style={{ textAlign: "center", color: "#FFFFFF", fontSize: 20 }}>
          Login
        </Text>
      </TouchableOpacity>
      <Text style={{ textAlign: "center", marginTop: 30, color: '#575757'}}>
        - OR Continue with -
      </Text>
      <View style={{flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 12}}>
        <SocialIcon icon={<GoogleIcon/>}/>
        <SocialIcon icon={<AppleIcon/>}/>
        <SocialIcon icon={<FacebookIcon/>}/>
      </View>
      <Text style={{color: "#575757", textAlign: 'center', marginTop: 24}}>
        Create An Account <Text style={{color: "#F83758", textDecorationLine: 'underline'}}>Sign Up</Text>
      </Text>
    </View>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    paddingTop: vs(50),
    paddingHorizontal: s(24),
  },
  headerContainer: {
    marginTop: s(16),
    gap: 6,
  },
  textContainer: {
    fontSize: 36,
    fontWeight: 700,
  },
  textFieldContainer: {
    gap: 24,
    marginTop: 24,
  },
});
