import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function App() {
  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        // Pega os dados do episódio
        const episodeRes = await fetch("https://rickandmortyapi.com/api/episode/6");
        const episodeData = await episodeRes.json();
        setEpisode(episodeData);

        // Pega os dados dos personagens (todas as URLs)
        const characterData = await Promise.all(
          episodeData.characters.map(async (url) => {
            const res = await fetch(url);
            return await res.json();
          })
        );
        setCharacters(characterData);
      } catch (error) {
        console.error(error);
      }
    }

    fetchData();
  }, []);

  if (!episode) {
    return (
      <View style={styles.container}>
        <Text>Carregando episódio...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{episode.name}</Text>
      <Text>Air Date: {episode.air_date}</Text>
      <Text>Episode: {episode.episode}</Text>

      <Text style={styles.subtitle}>Personagens:</Text>
      {characters.map((char) => (
        <View key={char.id} style={styles.characterContainer}>
          <Image source={{ uri: char.image }} style={styles.image} />
          <Text>{char.name}</Text>
          <Text>Status: {char.status}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
  },
  characterContainer: {
    marginBottom: 15,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 5,
  },
});
