import { FlatList, StyleSheet, Text, View } from "react-native";

const concluidas = [
  { id: "2", titulo: "Fazer exercícios", data: "01/06/2025" },
];

export default function Concluidas() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tarefas Concluídas</Text>
      <FlatList
        data={concluidas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.check}>✅</Text>
            <View>
              <Text style={styles.titulo}>{item.titulo}</Text>
              <Text style={styles.data}>Concluída em {item.data}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 16 },
  header: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  card: {
    backgroundColor: "#16213e",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  check: { fontSize: 24 },
  titulo: { color: "#fff", fontSize: 16 },
  data: { color: "#3fb950", fontSize: 12, marginTop: 2 },
});
