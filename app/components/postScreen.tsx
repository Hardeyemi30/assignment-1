import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import ImageGrid from "./imageGrid";

const showAlert = () => {
  Alert.alert("Alert Button pressed");
};

const images = [
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
];

export default function PostScreen() {
  return (
    <View style={styles.container}>
      <ImageGrid images={images} />
      <Pressable style={styles.button} onPress={showAlert}>
        <Text style={styles.buttonText}>Alert</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    marginTop: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#19a01f",
    padding: 5,
    alignItems: "center",
    width: 100,
    marginTop: 10,
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16,
  },
});
