import { View } from "react-native";
import BottomTab from "./components/bottomTab";
import Header from "./components/header";
import PostScreen from "./components/postScreen";
import Profile from "./components/profile";

export default function Index() {
  return (
    <View style={{ flex: 4, padding: 16 }}>
      <Header />
      <Profile />
      <PostScreen />
      <BottomTab />
    </View>
  );
}
