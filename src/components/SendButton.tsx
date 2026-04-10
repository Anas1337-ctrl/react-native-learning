import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'
import Feather from '@expo/vector-icons/Feather';

const SendButton = () => {
  return (
    <TouchableOpacity style={styles.circle}>
      <Feather name="send" size={s(20)} color="white" />
    </TouchableOpacity>
  )
}

export default SendButton

const styles = StyleSheet.create({
    circle: {
        height: s(46),
        width: s(46),
        borderRadius: s(23),
        backgroundColor: '#1077AF',
        justifyContent: 'center',
        alignItems: 'center',
    }
})