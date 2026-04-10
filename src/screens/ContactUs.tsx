import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserAvatar from '../components/UserAvatar'
import BackButton from '../components/BackButton'
import { vs, s } from 'react-native-size-matters'
import SendButton from '../components/SendButton'
import SocialCircle from '../components/SocialCircle'
import SocialSection from '../components/SocialSection'
import {FontAwesome, FontAwesome6, Entypo, FontAwesome5} from '@expo/vector-icons'; 


const ContactUs = () => {
  return (
    <View style={styles.container}>
        <View style={styles.headerContainer}>
            <BackButton/>
            <UserAvatar/>
        </View>
        <Text style={styles.socialHeader}>Contact Us</Text>
        <View style={styles.socialContainer}>
            <Text style={styles.socialTitle}>Social Media Platforms</Text>
            <SocialSection icon={<FontAwesome name="whatsapp" size={24} color="#178AD9" />} title="WhatsApp" />
            <SocialSection icon={<FontAwesome6 name="x-twitter" size={24} color="#178AD9" />} title="X" />
            <SocialSection icon={<Entypo name="instagram" size={24} color="#178AD9" />} title="Instagram" />
            <SocialSection icon={<FontAwesome6 name="snapchat" size={24} color="#178AD9" />} title="Snapchat" />
            <SocialSection icon={<FontAwesome5 name="tiktok" size={24} color="#178AD9" />} title="Tik Tok" />
        </View>
    </View>
  )
}

export default ContactUs

const styles = StyleSheet.create({
    container: {
        marginTop: vs(50),
        paddingHorizontal: s(17)
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    socialContainer: {
        backgroundColor: "#F5F5FA",
        borderRadius: s(14),
        paddingHorizontal: s(18),
        paddingVertical: vs(15),
        marginTop: vs(22),
    },
    socialTitle: {
        fontSize: s(16),
        fontWeight: '600',
        fontFamily: 'IBM Plex Sans Arabic',

    },
    socialHeader: {
        fontSize: s(30),
        fontWeight: '600',
        fontFamily: 'IBM Plex Sans Arabic',
        marginTop: vs(20),
        marginStart: s(12),
    }
})