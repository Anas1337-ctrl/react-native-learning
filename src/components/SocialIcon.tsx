import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC }  from 'react'
import { s, vs } from "react-native-size-matters";


interface SocialSection {
    icon: React.ReactNode,  
}

const SocialIcon: FC<SocialSection> = ({icon}) => {
  return (
    <TouchableOpacity style={styles.container}>
        {icon}
    </TouchableOpacity>
  )
}

export default SocialIcon

const styles = StyleSheet.create({
    container: {
        width: s(54),
        height: s(54),
        borderRadius: s(27),
        borderColor: "#F83758",
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})