import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Home({ nome }) {

  const musicas = [
    { id: '1', nome: 'Shape of You - Ed Sheeran' },
    { id: '2', nome: 'Blinding Lights - The Weeknd' },
    { id: '3', nome: 'Levitating - Dua Lipa' },
    { id: '4', nome: 'As It Was - Harry Styles' }
  ];

  const frases = [
    "A música move o mundo 🎶",
    "Sinta o ritmo!",
    "Aumenta o volume 🔊",
    "Viva a música!"
  ];

  const frase = frases[Math.floor(Math.random() * frases.length)];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Olá {nome} 👋</Text>
      <Text style={styles.frase}>{frase}</Text>

      <FlatList
        data={musicas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>🎵 {item.nome}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:20, backgroundColor:'#121212'},
  title:{color:'#fff', fontSize:20},
  frase:{color:'#1DB954', marginBottom:10},
  item:{color:'#fff', padding:10, borderBottomWidth:1, borderBottomColor:'#333'}
});