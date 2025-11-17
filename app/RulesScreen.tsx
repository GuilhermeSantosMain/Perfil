import { HeaderComponent } from "@/components/HeaderComponent/HeaderComponent";
import { StyleSheet, Text, View } from "react-native";

export default function RulesScreen() {
  return (
    <View style={styles.container}>
      <HeaderComponent />
      <Text>Rules</Text>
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
