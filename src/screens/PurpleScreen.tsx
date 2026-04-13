import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'

const PurpleScreen = () => {
    const navigation = useNavigation()
    const {name, params} = useRoute()

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Purple</Text>
      <Text style={styles.text}>Hello, {params?.name}</Text>
    </View>
  )
}

export default PurpleScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'purple',
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: 30
    }
})