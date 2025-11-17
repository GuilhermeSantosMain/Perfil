import { HeaderComponent } from "@/components/HeaderComponent/HeaderComponent";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  ImageSourcePropType,
} from "react-native";

class Player {
  name: string;
  image: ImageSourcePropType;

  constructor(name: string, image: ImageSourcePropType) {
    this.name = name;
    this.image = image;
  }
}

export default function NewPlayerScreen() {
  return (
    <View style={styles.container}>
      <HeaderComponent />

      <Image
        style={{
          width: 50,
          height: 50,
        }}
        // source={item.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A2166",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  button: {
    borderColor: "#fff",
    borderWidth: 1,
    borderRadius: 3,
    padding: 8,
    width: 80,
    alignItems: "center",
  },
  buttonText: { color: "#fff" },
  buttonBigger: {
    borderColor: "#fff",
    borderWidth: 1,
    borderRadius: 3,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center",
    alignSelf: "center",
  },
  buttonBiggerText: { color: "#fff", fontSize: 28 },
  listHeaderText: { color: "#fff", fontSize: 20 },
});
