import { StyleSheet, Text, View, ImageBackground, Dimensions } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import VideoIcon from "../assets/icons";

const Phone_WIDTH = Dimensions.get("window").width;
const cardWidth = (Phone_WIDTH - s(16) * 3) / 2;

interface MediationCardProps {
  imageURL: string;
  title: string;
  date: string;
}

const MediationCard = ({ imageURL, title, date }: MediationCardProps) => {
  return (
    <ImageBackground
      source={{
        uri: imageURL,
      }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />
      <View style={styles.liveBadge}>
        <Text style={styles.liveText}>LIVE</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardText}>{title}</Text>
        <View style={styles.rowText}>
        <VideoIcon/>
        <Text style={styles.cardText}>{date}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default MediationCard;

const styles = StyleSheet.create({
  imageContainer: {
    height: vs(140),
    width: cardWidth,
    borderRadius: s(12),
    overflow: 'hidden',
  },
  image: {
    height: "100%",
    width: "100%",
    opacity: 0.7,
    resizeMode: "cover",
  },
  cardContent: {
    position: "absolute",
    left: s(10),
    bottom: s(10),
  },
  cardText: {
    color: "#FFFFFF",
    fontSize: s(12),
    fontWeight: "semibold",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  rowText: {
    flexDirection: 'row',
    gap: s(4),
  },
  liveBadge: {
    backgroundColor: "#E41111",
    height: vs(22),
    width: s(40),
    borderRadius: s(90),
    position: 'absolute',
    top: vs(10),
    right: s(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveText: {
    color: "#FFFFFF",
    fontSize: s(11),
    fontWeight: "semibold",
  }
});
