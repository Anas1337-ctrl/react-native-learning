import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import BackButton from "../components/BackButton";
import { s, vs } from "react-native-size-matters";
import PayMethodCard from "../components/PayMethodCard";
import PaymentList from "../components/PaymentList";
import BankCardBox from "../components/BankCardBox";
import AddButton from "../components/AddButton";

const PaymentScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <BackButton />
        <Text style={styles.headerText}>Payment</Text>
      </View>
      <PaymentList />
      <View style={{ paddingHorizontal: 4 }}>
        <BankCardBox />
      </View>
      <View style={{ paddingHorizontal: 4 }}>
        <AddButton isFill={false} color="#FFFFFF" showIcon={true} btnText="ADD NEW"/>
      </View>
      <View
        style={{
          paddingHorizontal: 8,
          flexDirection: "row",
          marginTop: 16,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#A0A5BA", fontWeight: "400", fontSize: 14 }}>
          TOTAL:
        </Text>
        <Text
          style={{
            color: "#181C2E",
            fontWeight: "400",
            fontSize: 30,
            marginLeft: 12,
          }}
        >
          $96
        </Text>
      </View>
      <View style={{ paddingHorizontal: 4, marginBottom: 30 }}>
        <AddButton isFill={true} color="#FF7622" showIcon={false} btnText="PAY & CONFIRM"/>
      </View>
    </ScrollView>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: vs(37),
  },
  headerText: {
    fontSize: s(17),
    color: "#181C2E",
    fontWeight: "semibold",
    marginStart: s(12),
  },
  container: {
    flex: 1,
    marginTop: vs(50),
    paddingHorizontal: s(16),
  },
});
