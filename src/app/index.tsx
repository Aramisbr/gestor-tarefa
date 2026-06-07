import { useRouter } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../services/firebase";

type Tarefa = {
  id: string;
  titulo: string;
  status: string;
};

export default function Home() {
  const router = useRouter();
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "tarefas"), (snapshot) => {
      const dados = snapshot.docs.map((doc) => ({
        id: doc.id,
        titulo: doc.data().titulo,
        status: doc.data().status,
      }));
      setTarefas(dados);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Minhas Tarefas</Text>
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={{ color: "#888", textAlign: "center", marginTop: 40 }}>
            Nenhuma tarefa cadastrada.
          </Text>
        }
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
