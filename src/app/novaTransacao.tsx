import { addDoc, collection } from "firebase/firestore";
import { useFormik } from "formik";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Yup from "yup";
import { db } from "../services/firebase";

const categorias = [
  "Alimentação",
  "Transporte",
  "Saúde",
  "Lazer",
  "Moradia",
  "Educação",
  "Outros",
];

const schema = Yup.object({
  descricao: Yup.string()
    .min(3, "Mínimo 3 caracteres")
    .required("Descrição obrigatória"),
  valor: Yup.number()
    .positive("Valor deve ser positivo")
    .required("Valor obrigatório"),
});

export default function NovaTransacao() {
  const [tipo, setTipo] = useState<"gasto" | "entrada">("gasto");
  const [categoria, setCategoria] = useState("Alimentação");

  const formik = useFormik({
    initialValues: { descricao: "", valor: "" },
    validationSchema: schema,
    onSubmit: async (values) => {
      try {
        await addDoc(collection(db, "transacoes"), {
          descricao: values.descricao,
          valor: parseFloat(values.valor),
          tipo,
          categoria,
          data: new Date().toISOString(),
        });
        Alert.alert("✅ Salvo!", `Transação "${values.descricao}" registrada.`);
        formik.resetForm();
      } catch (error) {
        Alert.alert("Erro", "Não foi possível salvar.");
      }
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tipo</Text>
      <View style={styles.tipoRow}>
        <TouchableOpacity
          style={[styles.tipoBotao, tipo === "gasto" && styles.tipoAtivo]}
          onPress={() => setTipo("gasto")}
        >
          <Text style={styles.tipoTexto}>Gasto</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tipoBotao,
            tipo === "entrada" && styles.tipoAtivoEntrada,
          ]}
          onPress={() => setTipo("entrada")}
        >
          <Text style={styles.tipoTexto}>Entrada</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Almoço, Salário..."
        placeholderTextColor="#555"
        value={formik.values.descricao}
        onChangeText={formik.handleChange("descricao")}
      />
      {formik.errors.descricao && (
        <Text style={styles.erro}>{formik.errors.descricao}</Text>
      )}

      <Text style={styles.label}>Valor (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        placeholderTextColor="#555"
        keyboardType="numeric"
        value={formik.values.valor}
        onChangeText={formik.handleChange("valor")}
      />
      {formik.errors.valor && (
        <Text style={styles.erro}>{formik.errors.valor}</Text>
      )}

      <Text style={styles.label}>Categoria</Text>
      <View style={styles.categoriaRow}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBotao, categoria === cat && styles.catAtivo]}
            onPress={() => setCategoria(cat)}
          >
            <Text
              style={[styles.catTexto, categoria === cat && { color: "#fff" }]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => formik.handleSubmit()}
      >
        <Text style={styles.btnTexto}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 16 },
  label: { color: "#aaa", marginBottom: 6, marginTop: 16 },
  input: {
    backgroundColor: "#16213e",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
  },
  erro: { color: "#ff6b6b", fontSize: 12, marginTop: 4 },
  tipoRow: { flexDirection: "row", gap: 12 },
  tipoBotao: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#16213e",
    alignItems: "center",
  },
  tipoAtivo: { backgroundColor: "#ff6b6b" },
  tipoAtivoEntrada: { backgroundColor: "#3fb950" },
  tipoTexto: { color: "#fff", fontWeight: "bold" },
  categoriaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  catBotao: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#16213e",
    borderWidth: 1,
    borderColor: "#333",
  },
  catAtivo: { backgroundColor: "#6C63FF", borderColor: "#6C63FF" },
  catTexto: { color: "#888", fontSize: 12 },
  btn: {
    backgroundColor: "#6C63FF",
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    alignItems: "center",
  },
  btnTexto: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
