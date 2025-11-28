import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
  const [cidade, setCidade] = useState("");
  const [clima, setClima] = useState<any>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const API_KEY = "fda34d5383310eedd18b3eddf430bb4b"; 

  async function buscarClima() {
    if (!cidade.trim()) {
      setErro("Digite o nome de uma cidade.");
      return;
    }

    setCarregando(true);
    setErro("");
    setClima(null);

    try {
      const resposta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&lang=pt_br&units=metric`
      );

      if (!resposta.ok) {
        setErro("Cidade não encontrada.");
        setCarregando(false);
        return;
      }

      const dados = await resposta.json();
      setClima(dados);
    } catch (e) {
      setErro("Erro ao buscar previsão. Tente novamente.");
    }

    setCarregando(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Previsão do Tempo</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome da cidade"
        value={cidade}
        onChangeText={setCidade}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarClima}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {carregando && <ActivityIndicator size="large" />}

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {clima && (
        <View style={styles.card}>
          <Text style={styles.nomeCidade}>{clima.name}</Text>

          <MaterialCommunityIcons
            name={clima.weather[0].icon.includes("n") ? "weather-night" : "weather-sunny"}
            size={64}
            color="#fff"
          />

          <Text style={styles.temperatura}>{clima.main.temp.toFixed(1)}°C</Text>
          <Text style={styles.descricao}>{clima.weather[0].description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#0b132b",
    justifyContent: "flex-start",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
    marginTop: 80,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 18,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#1c2541",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  erro: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#3a506b",
    marginTop: 30,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  nomeCidade: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  temperatura: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
    marginVertical: 10,
  },
  descricao: {
    color: "#fff",
    fontSize: 20,
    textTransform: "capitalize",
  },
});
