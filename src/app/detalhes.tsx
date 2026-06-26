import { useLocalSearchParams, useRouter } from "expo-router";
import { Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Detalhes() {
  const { descricao, valor, tipo, categoria } = useLocalSearchParams();
  const router = useRouter();

  const compartilhar = async () => {
    await Share.share({
      message: `Transação: ${descricao}\nTipo: ${tipo}\nCategoria: ${categoria}\nValor: R$ ${Number(valor).toFixed(2)}`,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.descricao}>{descricao}</Text>
      <Text
        style={[
          styles.valor,
          tipo === "entrada" ? styles.entrada : styles.gasto,
        ]}
      >
        {tipo === "entrada" ? "+" : "-"} R$ {Number(valor).toFixed(2)}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Tipo</Text>
        <Text style={styles.info}>
          {tipo === "entrada" ? "Entrada" : "Gasto"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Categoria</Text>
        <Text style={styles.info}>{categoria}</Text>
      </View>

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
  descricao: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  valor: { fontSize: 32, fontWeight: "bold", marginBottom: 24 },
  entrada: { color: "#3fb950" },
  gasto: { color: "#ff6b6b" },
  card: {
    backgroundColor: "#16213e",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  label: { color: "#888", fontSize: 12, marginBottom: 4 },
  info: { color: "#fff", fontSize: 16 },
  btn: {
    backgroundColor: "#6C63FF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
    marginTop: 12,
  },
  btnVoltar: {
    backgroundColor: "#16213e",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  btnTexto: { color: "#fff", fontWeight: "bold" },
});
