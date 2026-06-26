import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { db } from "../services/firebase";

const listaCategorias = [
  { id: "1", nome: "Alimentação", icone: "🍔" },
  { id: "2", nome: "Transporte", icone: "🚗" },
  { id: "3", nome: "Saúde", icone: "💊" },
  { id: "4", nome: "Lazer", icone: "🎮" },
  { id: "5", nome: "Moradia", icone: "🏠" },
  { id: "6", nome: "Educação", icone: "📚" },
  { id: "7", nome: "Outros", icone: "📦" },
];

export default function Categorias() {
  const [transacoes, setTransacoes] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "transacoes"), (snapshot) => {
      setTransacoes(snapshot.docs.map((doc) => doc.data()));
    });
    return unsubscribe;
  }, []);

  const totalPorCategoria = (nome: string) => {
    return transacoes
      .filter((t) => t.categoria === nome && t.tipo === "gasto")
      .reduce((acc, t) => acc + t.valor, 0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gastos por Categoria</Text>
      <FlatList
        data={listaCategorias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.icone}>{item.icone}</Text>
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.total}>
                R$ {totalPorCategoria(item.nome).toFixed(2)}
              </Text>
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
  info: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nome: { color: "#fff", fontSize: 15 },
  total: { color: "#ff6b6b", fontSize: 15, fontWeight: "bold" },
});
