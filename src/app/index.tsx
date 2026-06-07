import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const tarefas = [
  { id: "1", titulo: "Estudar React Native", status: "pendente" },
  { id: "2", titulo: "Fazer exercícios", status: "concluida" },
  { id: "3", titulo: "Ler documentação", status: "pendente" },
];

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Minhas Tarefas</Text>
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(
                `/detalhes?id=${item.id}&titulo=${item.titulo}&status=${item.status}` as any,
              )
            }
          >
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text
              style={[
                styles.status,
                item.status === "concluida"
                  ? styles.concluida
                  : styles.pendente,
              ]}
            >
              {item.status}
            </Text>
          </TouchableOpacity>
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
  },
  titulo: { color: "#fff", fontSize: 16 },
  status: { fontSize: 12, marginTop: 4 },
  pendente: { color: "#f0a500" },
  concluida: { color: "#3fb950" },
});
