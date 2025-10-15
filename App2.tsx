import { StatusBar } from "expo-status-bar";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App2() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>VAMO GREMIOOO</Text>
        <Image
          source={{
            uri: "https://www.gremistas.net/wp-content/uploads/jogadores-do-gremio-comemoram-gol-2024.jpg",
          }}
          style={{ width: 100, height: 100 }}
        ></Image>
        {/**iMAGEM IMPORTADA LOCALMENTE */}

        <Image
          source={require("./assets/gremiodale.webp")}
          style={{ width: 100, height: 100 }}
        ></Image>
        <Button
          title="Clique aqui"
          onPress={() => {
            alert("Eita");
          }}
        ></Button>

        <TouchableOpacity
          onPress={() => alert("Pressionado!")}
          style={{ backgroundColor: "#007AFF", padding: 10, borderRadius: 5 }}
        >
          <Text style={{ color: "#0c0c0d" }}>Daleeeeee</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#326fa8",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  text: {
    color: "#0c0d0d",
    fontWeight: "bold",
    fontSize: 36,
  },
});
