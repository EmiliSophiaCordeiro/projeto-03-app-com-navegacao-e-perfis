import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Login({ navigation }) {
  const [user, setUser] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    if (user === 'Jacinto Pinto' && senha === '123') {
      navigation.replace('Tabs', { nome: user });
    } else {
      alert('Login inválido 🎧');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎧 MusicApp</Text>

      <TextInput placeholder="Usuário" style={styles.input} onChangeText={setUser}/>
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} onChangeText={setSenha}/>

      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={{color:'#fff'}}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', padding:20, backgroundColor:'#121212'},
  title:{fontSize:28, color:'#1DB954', textAlign:'center', marginBottom:20},
  input:{backgroundColor:'#fff', marginVertical:10, padding:10, borderRadius:10},
  botao:{backgroundColor:'#1DB954', padding:15, alignItems:'center', borderRadius:10}
});