import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { StyleSheet, View } from "react-native";

export default function BottomTab() {
  return (
    <View style={styles.container}>
      <Octicons name="home" size={30} color="black" />
      <Octicons name="search" size={30} color="black" />
      <MaterialCommunityIcons
        name="movie-play-outline"
        size={30}
        color="black"
      />
      <MaterialCommunityIcons name="shopping-outline" size={30} color="black" />
      <Ionicons name="person-circle" size={30} color="black" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
});
