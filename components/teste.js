import { Text, View, StyleSheet, Image, Button } from 'react-native';

export default function Consumir(){
 async function buscarPokeAPI(){

  }
    return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        oi
      </Text>
      < Button title="clique aqui"  onPress={buscarPokeAPI}/>
      <Image style={styles.santos} source={require('../imagens/ss.jpeg')}/>
    </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    margin: 24,
    marginTop: 0,
    fontSize:30,
    fontWeight: 'bolder',
    textAlign: 'center',
  },
  santos:{
    alignItems: 'center',
  }
  });

//https://pokeapi.co/api/v2/pokemon-species/

//<Image style={styles.logo} source={require('../assets/snack-icon.png')} />