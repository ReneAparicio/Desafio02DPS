// pantalla de login para empleada del restaurante

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const CREDENCIALES_EMPLEADA = {
    usuario: 'empleada@picapollo.com',
    password: 'picapollo2024'
  };

  function handleLogin() {
    if (email.trim() === '') {
      Alert.alert('Error', 'Ingrese el usuario de empleada');
      return;
    }
    if (password.trim() === '') {
      Alert.alert('Error', 'Ingrese la contraseña');
      return;
    }
    if (email !== CREDENCIALES_EMPLEADA.usuario) {
      Alert.alert('Error', 'Usuario de empleada incorrecto');
      return;
    }
    if (password !== CREDENCIALES_EMPLEADA.password) {
      Alert.alert('Error', 'Contraseña incorrecta');
      return;
    }
    
    Alert.alert('Bienvenida', 'Has ingresado al sistema de reservas');
    navigation.replace('MainTabs');
  }

  return (
    <View style={styles.container}>
      <Logo tamaño={80} />
      <Text style={styles.titulo}>PICAPOLLO PREMIUM</Text>
      <Text style={styles.subtitulo}>Sistema de Reservas - Empleadas</Text>
      
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Usuario de empleada"
          placeholderTextColor="#888888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#888888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <BotonPersonalizado titulo="INGRESAR" alPresionar={handleLogin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#0A0A0A'
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#D4AF37',
    marginBottom: 5,
    marginTop: 10
  },
  subtitulo: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 40
  },
  formContainer: {
    width: '100%'
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#1A1A1A',
    fontSize: 16,
    color: '#FFFFFF'
  }
});