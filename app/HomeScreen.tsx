import { HeaderComponent } from "@/components/HeaderComponent/HeaderComponent";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter, Link } from "expo-router";
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  ImageSourcePropType,
  Pressable,
} from "react-native";

class Player {
  name: string;
  image: ImageSourcePropType;

  constructor(name: string, image: ImageSourcePropType) {
    this.name = name;
    this.image = image;
  }
}

export default function HomeScreen() {
  const router = useRouter();
  const player1: Player = new Player(
    "Guilherme",
    require("../assets/images/profile/cat-profile.png")
  );
  const player2: Player = new Player(
    "Marcelle",
    require("../assets/images/profile/panda-profile.png")
  );
  const player3: Player = new Player(
    "Marina",
    require("../assets/images/profile/fox-profile.png")
  );
  const player4: Player = new Player(
    "Pedro",
    require("../assets/images/profile/deer-profile.png")
  );
  const players = [player1, player2, player3, player4];

  return (
    <View style={styles.container}>
      <HeaderComponent hideBackButton />
      <Pressable
        onPress={() => router.navigate("NewPlayerScreen")}
        style={styles.buttonBigger}
      >
        <Text style={styles.buttonBiggerText}>Adicionar Jogador</Text>
      </Pressable>
      <FlatList
        ListHeaderComponentStyle={{ alignItems: "center" }}
        ListHeaderComponent={
          <View
            style={{
              alignItems: "center",
              flexDirection: "row",
              marginVertical: 20,
              justifyContent: "center",
              width: "100%",
            }}
          >
            <View
              style={{
                height: 2,
                backgroundColor: "#fff",
                width: "35%",
                margin: 4,
              }}
            />
            <Text style={styles.listHeaderText}>Jogadores</Text>
            <View
              style={{
                height: 2,
                backgroundColor: "#fff",
                width: "35%",
                margin: 4,
              }}
            />
          </View>
        }
        data={players}
        renderItem={({ item }) => {
          return (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#fff",
                margin: 4,
                padding: 8,
                borderRadius: 5,
              }}
            >
              <Image
                style={{
                  width: 50,
                  height: 50,
                }}
                source={item.image}
              />
              <Text>{item.name}</Text>
              <TouchableOpacity onPress={() => {}}>
                <Ionicons
                  name="trash"
                  style={{ color: "#f00", fontSize: 30 }}
                />
              </TouchableOpacity>
            </View>
          );
        }}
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
