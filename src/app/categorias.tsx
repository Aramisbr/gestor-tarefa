import { FlatList, StyleSheet, Text, View } from "react-native";

const categorias = [
  { id: "1", nome: "Estudos", icone: "📚", total: 2 },
  { id: "2", nome: "Saúde", icone: "💪", total: 1 },
  { id: "3", nome: "Trabalho", icone: "💼", total: 4 },
  { id: "4", nome: "Pessoal", icone: "🏠", total: 3 },
  { id: "5", nome: "Finanças", icone: "💰", total: 2 },
];

export default function Categorias() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Categorias</Text>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.icone}>{item.icone}</Text>
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.total}>{item.total} tarefas</Text>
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
  icone: { fontSize: 28 },
  nome: { color: "#fff", fontSize: 16 },
  total: { color: "#888", fontSize: 12, marginTop: 2 },
});
