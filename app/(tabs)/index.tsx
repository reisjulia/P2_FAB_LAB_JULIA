import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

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
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.container}>

        <Image
          source={{
            uri: "https://www.alegriafm.net/files/2020/05/previs%C3%A3odotempo.png",
          }}
          style={styles.headerImage}
        />

        <Text style={styles.titulo}>Busque a sua cidade desejada abaixo</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite o nome da cidade"
          value={cidade}
          onChangeText={setCidade}
        />

        <TouchableOpacity style={styles.botao} onPress={buscarClima}>
          <Text style={styles.botaoTexto}>Buscar</Text>
        </TouchableOpacity>

        {carregando && <ActivityIndicator size="large" color="#fff" />}

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        {clima && (
          <View style={styles.card}>

            <Text style={styles.nomeCidade}>{clima.name}</Text>

            <MaterialCommunityIcons
              name={clima.weather[0].icon.includes("n") ? "weather-night" : "weather-sunny"}
              size={90}
              color="#fff"
              style={{ marginVertical: 10 }}
            />

            <Text style={styles.temperatura}>
              {clima.main.temp.toFixed(0)}°C
            </Text>

            <Text style={styles.descricao}>{clima.weather[0].description}</Text>

            <View style={styles.infoContainer}>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="thermometer" size={28} color="#fff" />
                <Text style={styles.infoTexto}>
                  Sensação: {clima.main.feels_like.toFixed(0)}°C
                </Text>
              </View>

              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="water" size={28} color="#fff" />
                <Text style={styles.infoTexto}>Umidade: {clima.main.humidity}%</Text>
              </View>

              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="weather-windy" size={28} color="#fff" />
                <Text style={styles.infoTexto}>Vento: {clima.wind.speed} km/h</Text>
              </View>
            </View>

          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 40,
  },
  container: {
    flex: 1,
    padding: 29,
    backgroundColor: "#025da5",
  },
  headerImage: {
    width: "100%",
    height: 160,
    resizeMode: "contain",
    marginBottom: 50,
    marginTop: 50
  },
  titulo: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#ffffffdd",
    padding: 14,
    borderRadius: 10,
    fontSize: 18,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#2b89d6ff",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  erro: {
    color: "#ffdddd",
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
  },
  card: {
    marginTop: 30,
    backgroundColor: "#ffffff22",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    backdropFilter: "blur(10px)",
  },
  nomeCidade: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  temperatura: {
    color: "#fff",
    fontSize: 70,
    fontWeight: "bold",
  },
  descricao: {
    color: "#fff",
    fontSize: 22,
    marginBottom: 20,
    textTransform: "capitalize",
  },
  infoContainer: {
    width: "100%",
    marginTop: 10,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },
  infoTexto: {
    color: "#fff",
    fontSize: 18,
    marginLeft: 10,
  },
});

