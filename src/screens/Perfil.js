import { View, Text, Button, Image, StyleSheet } from 'react-native';

export default function Perfil({ navigation, nome }) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://i.pinimg.com/736x/1f/ce/c1/1fcec16398d3c3bc58937b6b411b08ee.jpg' }}
        style={styles.img}
      />

      <Text style={styles.text}>Nome: {nome}</Text>
      <Text style={styles.text}>Email: jacintopinto@gmail.com</Text>
      <Text style={styles.text}>Nascimento: 10/10/1746</Text>

      <Button title="Logout" onPress={() => navigation.replace('Login')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#121212'},
  text:{color:'#fff', margin:5},
  img:{width:100, height:100, borderRadius:50, marginBottom:10}
});