import { useRouter } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../services/firebase";

type Transacao = {
  id: string;
  descricao: string;
  valor: number;
  tipo: "gasto" | "entrada";
  categoria: string;
  data: string;
};

export default function Home() {
  const router = useRouter();
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "transacoes"), (snapshot) => {
      const dados = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Transacao[];
      setTransacoes(dados);
    });
    return unsubscribe;
  }, []);

  const totalEntradas = transacoes
    .filter((t) => t.tipo === "entrada")
    .reduce((acc, t) => acc + t.valor, 0);

  const totalGastos = transacoes
    .filter((t) => t.tipo === "gasto")
    .reduce((acc, t) => acc + t.valor, 0);

  const saldo = totalEntradas - totalGastos;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Resumo Financeiro</Text>

      <View style={styles.resumo}>
        <View style={styles.resumoItem}>
          <Text style={styles.resumoLabel}>Entradas</Text>
          <Text style={[styles.resumoValor, { color: "#3fb950" }]}>
            R$ {totalEntradas.toFixed(2)}
          </Text>
        </View>
        <View style={styles.resumoItem}>
          <Text style={styles.resumoLabel}>Gastos</Text>
          <Text style={[styles.resumoValor, { color: "#ff6b6b" }]}>
            R$ {totalGastos.toFixed(2)}
          </Text>
        </View>
        <View style={styles.resumoItem}>
          <Text style={styles.resumoLabel}>Saldo</Text>
          <Text
            style={[
              styles.resumoValor,
              { color: saldo >= 0 ? "#3fb950" : "#ff6b6b" },
            ]}
          >
            R$ {saldo.toFixed(2)}
          </Text>
        </View>
      </View>

      <Text style={styles.subheader}>Últimas Transações</Text>
      <FlatList
        data={transacoes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma transação cadastrada.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(
                `/detalhes?id=${item.id}&descricao=${item.descricao}&valor=${item.valor}&tipo=${item.tipo}&categoria=${item.categoria}` as any,
              )
            }
          >
            <View>
              <Text style={styles.descricao}>{item.descricao}</Text>
              <Text style={styles.categoria}>{item.categoria}</Text>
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
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 16 },
  header: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  subheader: { color: "#aaa", fontSize: 14, marginBottom: 8, marginTop: 8 },
  resumo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  resumoItem: {
    backgroundColor: "#16213e",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: "center",
  },
  resumoLabel: { color: "#aaa", fontSize: 11, marginBottom: 4 },
  resumoValor: { fontSize: 14, fontWeight: "bold" },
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
