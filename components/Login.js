import React, { useState } from 'react';
import {ImageBackground,View,Text,TextInput,TouchableOpacity,Image,StyleSheet} from 'react-native';

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarUser, setMostrarUser] = useState(false);

  const handleLogin = () => {
    if (email === 'joao'&& senha === '2106') {
      setMostrarUser(true);
      setIsLoggedIn(true); 
    } else {
      setMostrarUser(false);
      alert('Email incorreto!');
    }
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://img.freepik.com/vetores-gratis/gradiente-de-onda-azul-fundo-de-projeto-abstrato_343694-4185.jpg?semt=ais_hybrid&w=740&q=80',
      }}
      style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          
           
        </View>

        <View style={styles.login}>
          <TextInput
            style={styles.input}
            placeholder="Digite o email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Digite a Senha"
            value={senha}
            onChangeText={setSenha}
            autoCapitalize="none"
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}> Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,

  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color:'f9f9f9'
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 10,
    color:'#f9f9f9'
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});