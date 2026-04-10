import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import TopTabs from '../components/TopTabs'
import MediationCard from '../components/MediationCard'
import {dummyData} from '../data/data'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Meditations</Text>
      <Text style={styles.text2}>Lorem Ipsum is simply dummy text</Text>
      <TopTabs />
      <FlatList 
      data={dummyData}
      renderItem={({ item }) => <MediationCard imageURL={item.image} title={item.title} date={item.date} />}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      columnWrapperStyle = {{
        marginBottom: vs(16),
        justifyContent: 'space-between',
      }}
      contentContainerStyle={{
        paddingVertical: vs(16),
      }}
      />
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        paddingTop: vs(50),
        paddingHorizontal: s(16),
    },
    text: {
        color: "#1D150F",
        fontSize: s(20),
        fontWeight: 'semibold',
        marginBottom: vs(6),
    },
    text2: {
        color: "#2C2016",
        fontSize: s(14),
        fontWeight: 'normal',
        marginBottom: vs(16),
    }
})