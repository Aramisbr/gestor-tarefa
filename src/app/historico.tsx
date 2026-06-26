import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { db } from "../services/firebase";

type Transacao = {
  id: string;
  descricao: string;
  valor: number;
  tipo: "gasto" | "entrada";
  categoria: string;
  data: string;
};

export default function Historico() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  useEffect(() => {
    const q = query(collection(db, "transacoes"), orderBy("data", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTransacoes(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Transacao[],
      );
    });
    return unsubscribe;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Histórico</Text>
      <FlatList
        data={transacoes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma transação ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.descricao}>{item.descricao}</Text>
              <Text style={styles.categoria}>
                {item.categoria} ·{" "}
                {new Date(item.data).toLocaleDateString("pt-BR")}
              </Text>
            </View>
            <Text
              style={[
                styles.valor,
                item.tipo === "entrada" ? styles.entrada : styles.gasto,
              ]}
            >
              {item.tipo === "entrada" ? "+" : "-"} R${" "}
              {Number(item.valor).toFixed(2)}
            </Text>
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
    justifyContent: "space-between",
    alignItems: "center",
  },
  descricao: { color: "#fff", fontSize: 15 },
  categoria: { color: "#888", fontSize: 12, marginTop: 2 },
  valor: { fontSize: 15, fontWeight: "bold" },
  entrada: { color: "#3fb950" },
  gasto: { color: "#ff6b6b" },
  vazio: { color: "#888", textAlign: "center", marginTop: 40 },
});
