import { useRouter } from "expo-router";
import { TouchableOpacity, StyleSheet, Text, View } from "react-native";

interface Props {
  hideBackButton?: boolean;
}

export function HeaderComponent({ hideBackButton = false }: Props) {
  const router = useRouter();
  return (
    <View style={styles.buttonsContainer}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={[
          styles.button,
          hideBackButton && { opacity: 0, pointerEvents: "none" },
        ]}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => router.navigate("RulesScreen")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Regras</Text>
      </TouchableOpacity>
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
});
