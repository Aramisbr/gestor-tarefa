import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { db } from "../services/firebase";

export default function Perfil() {
  const [transacoes, setTransacoes] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "transacoes"), (snapshot) => {
      setTransacoes(snapshot.docs.map((doc) => doc.data()));
    });
    return unsubscribe;
  }, []);

  const totalGastos = transacoes.filter((t) => t.tipo === "gasto").length;
  const totalEntradas = transacoes.filter((t) => t.tipo === "entrada").length;

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>A</Text>
      </View>
      <Text style={styles.nome}>Aramis</Text>
      <Text style={styles.cargo}>Gestor Financeiro Pessoal</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total de gastos registrados</Text>
        <Text style={styles.valor}>{totalGastos}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Total de entradas registradas</Text>
        <Text style={styles.valor}>{totalEntradas}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Total de transações</Text>
        <Text style={styles.valor}>{transacoes.length}</Text>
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
