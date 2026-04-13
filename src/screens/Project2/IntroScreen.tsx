import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import IntroLogo from '../../assets/icons'

const IntroScreen = () => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <IntroLogo/>
    </View>
  )
}

export default IntroScreen

const styles = StyleSheet.create({})