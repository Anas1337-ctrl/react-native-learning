import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from "react-native-size-matters";
import { CardIcon } from "../assets/icons";
import LottieView from 'lottie-react-native';

const BankCardBox = () => {
  return (
    <View style={styles.container}>
      {/* <CardIcon /> */}
      <LottieView
        autoPlay
        style={{
          width: s(150),
          height: s(150),
        }}
        // Find more Lottie files at https://lottiefiles.com/featured
        source={require('../assets/BankCardAnimation.json')}
      />
      <Text style={{color: "#32343E", fontSize: s(16), fontWeight: 'bold', marginTop: 17}}>No master card added</Text>
      <Text style={{color: "#2D2D2D", fontSize: s(15), textAlign: 'center', marginTop: 6, }}>You can add a mastercard and save it for later</Text>
    </View>
  )
}

export default BankCardBox

const styles = StyleSheet.create({
  container:{
    backgroundColor: "#F7F8F9",
    paddingVertical: vs(35),
    borderRadius: s(10),
    marginTop: vs(25),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(16)
  }
})