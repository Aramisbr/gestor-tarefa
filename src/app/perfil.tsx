import { StyleSheet, Text, View } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>A</Text>
      </View>
      <Text style={styles.nome}>Aramis</Text>
      <Text style={styles.cargo}>Backend Developer</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.valor}>aramis@email.com</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Tarefas criadas</Text>
        <Text style={styles.valor}>3</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Tarefas concluídas</Text>
        <Text style={styles.valor}>1</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    padding: 24,
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarTexto: { color: "#fff", fontSize: 32, fontWeight: "bold" },
  nome: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  cargo: { color: "#6C63FF", fontSize: 14, marginBottom: 32 },
  card: {
    backgroundColor: "#16213e",
    padding: 16,
    borderRadius: 8,
    width: "100%",
    marginBottom: 12,
  },
  label: { color: "#888", fontSize: 12, marginBottom: 4 },
  valor: { color: "#fff", fontSize: 16 },
});
