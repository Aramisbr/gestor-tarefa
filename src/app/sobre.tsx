import { StyleSheet, Text, View } from "react-native";

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gestor de Tarefas</Text>
      <Text style={styles.texto}>Versão 1.0.0</Text>
      <Text style={styles.texto}>
        App desenvolvido como projeto acadêmico para a disciplina de
        Desenvolvimento Mobile.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 24 },
  titulo: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  texto: { color: "#aaa", fontSize: 14, marginBottom: 12, lineHeight: 22 },
});
