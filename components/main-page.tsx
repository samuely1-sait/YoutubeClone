import React from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const recommendedTopic = [
  {
    id: 1,
    title: "Discover",
  },
  {
    id: 2,
    title: "All",
  },
  {
    id: 3,
    title: "New to You",
  },
  {
    id: 4,
    title: "Gaming",
  },
  {
    id: 5,
    title: "Music",
  },
  {
    id: 6,
    title: "Mixes",
  },
  {
    id: 7,
    title: "Live",
  },
];

const MainPage = () => {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/256/1384/1384060.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.headerText}>YouTube</Text>
      </View>
      {/* Recommended Topics Section */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.topicContainer}
      >
        {recommendedTopic.map((topics) => (
          <View key={topics.id} style={styles.topics}>
            <Text style={styles.topicTitle} numberOfLines={1}>
              {" "}
              {topics.title}
            </Text>
          </View>
        ))}
      </ScrollView>
      <Image
        source={{
          uri: "https://img.freepik.com/premium-vector/editable-italic-bold-text-place-your-advertisement-here-template-billboard-banner-flyer-vector_171508-3815.jpg",
        }}
        style={styles.shortsContainer}
      />
    </View>
  );
};

export default MainPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    backgroundColor: "#fff",
  },
  topicContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  topics: {
    alignItems: "center",
    marginRight: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  logo: {
    width: 75,
    height: 50,
    borderRadius: 15,
    borderWidth: 2,
    resizeMode: "cover",
    marginRight: 20,
  },
  topicTitle: {
    marginTop: 0,
    fontSize: 12,
    textAlign: "center",
    textAlignVertical: "center",
    alignSelf: "center",
    color: "#333",
    overflow: "hidden",
    paddingBottom: 6,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    lineHeight: 16,
  },
  shortsContainer: {
    flex: 1,
    alignItems: "flex-start",
    width: "100%",
    height: 75,
  },
});
