import { StyleSheet, Text, Image } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'

const UserAvatar = () => {
  return (
    <Image 
    source={{uri: "https://img.freepik.com/premium-vector/person-with-blue-shirt-that-says-name-person_1029948-7040.jpg?semt=ais_hybrid&w=740&q=80" }}
    style={styles.avatar}
    />
  )
}

export default UserAvatar

const styles = StyleSheet.create({
    avatar: {
        width: s(32),
        height: s(32),
        borderRadius: s(16),
    }
})