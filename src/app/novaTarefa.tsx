import { addDoc, collection } from "firebase/firestore";
import { useFormik } from "formik";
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

const schema = Yup.object({
  titulo: Yup.string()
    .min(3, "Mínimo 3 caracteres")
    .required("Título obrigatório"),
  descricao: Yup.string().required("Descrição obrigatória"),
});

export default function NovaTarefa() {
  const formik = useFormik({
    initialValues: { titulo: "", descricao: "" },
    validationSchema: schema,
    onSubmit: async (values) => {
      try {
        await addDoc(collection(db, "tarefas"), {
          titulo: values.titulo,
          descricao: values.descricao,
          status: "pendente",
          criadoEm: new Date().toISOString(),
        });
        Alert.alert(
          "✅ Salvo!",
          `Tarefa "${values.titulo}" salva no Firebase.`,
        );
        formik.resetForm();
      } catch (error) {
        Alert.alert("Erro", "Não foi possível salvar a tarefa.");
        console.error(error);
      }
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Estudar SQL"
        placeholderTextColor="#555"
        value={formik.values.titulo}
        onChangeText={formik.handleChange("titulo")}
      />
      {formik.errors.titulo && (
        <Text style={styles.erro}>{formik.errors.titulo}</Text>
      )}

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Descreva a tarefa..."
        placeholderTextColor="#555"
        multiline
        value={formik.values.descricao}
        onChangeText={formik.handleChange("descricao")}
      />
      {formik.errors.descricao && (
        <Text style={styles.erro}>{formik.errors.descricao}</Text>
      )}

      <TouchableOpacity
        style={styles.btn}
        onPress={() => formik.handleSubmit()}
      >
        <Text style={styles.btnTexto}>Salvar Tarefa</Text>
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
  btn: {
    backgroundColor: "#6C63FF",
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    alignItems: "center",
  },
  btnTexto: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
