import { useLocalSearchParams, useRouter } from "expo-router";
import { Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Detalhes() {
  const { titulo, status } = useLocalSearchParams();
  const router = useRouter();

  const compartilhar = async () => {
    await Share.share({ message: `Tarefa: ${titulo} — Status: ${status}` });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.status}>Status: {status}</Text>
      <TouchableOpacity style={styles.btn} onPress={compartilhar}>
        <Text style={styles.btnTexto}>Compartilhar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
        <Text style={styles.btnTexto}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 24 },
  titulo: { color: "#fff", fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  status: { color: "#aaa", fontSize: 16, marginBottom: 32 },
  btn: {
    backgroundColor: "#6C63FF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  btnVoltar: {
    backgroundColor: "#16213e",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  btnTexto: { color: "#fff", fontWeight: "bold" },
});
