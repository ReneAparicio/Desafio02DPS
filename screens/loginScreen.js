// pantalla de login para empleada del restaurante

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';

export default function LoginScreen({ navigation }) {
  // guardar lo que la empleada escribe en los campos
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // usuario y contraseña fijos (simula una base de datos)
  const CREDENCIALES_EMPLEADA = {
    usuario: 'empleada@picapollo.com',
    password: 'picapollo2026'
  };

  // funcion que revisa si el email tiene formato correcto
  function validarEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
  }

  // funcion que se ejecuta al presionar el boton INGRESAR
  function handleLogin() {
    // validar que el campo email no este vacio
    if (email.trim() === '') {
      Alert.alert('Error', 'Ingrese el usuario de empleada');
      return;
    }
    // validar que el campo password no este vacio
    if (password.trim() === '') {
      Alert.alert('Error', 'Ingrese la contraseña');
      return;
    }
    // validar que el email tenga formato correcto
    if (!validarEmail(email)) {
      Alert.alert('Error', 'Ingrese un correo electronico valido (ejemplo: usuario@dominio.com)');
      return;
    }
    // validar que el email sea el correcto
    if (email !== CREDENCIALES_EMPLEADA.usuario) {
      Alert.alert('Error', 'Usuario de empleada incorrecto');
      return;
    }
    // validar que la contraseña sea la correcta
    if (password !== CREDENCIALES_EMPLEADA.password) {
      Alert.alert('Error', 'Contraseña incorrecta');
      return;
    }
    
    // si todo esta bien, mostrar mensaje y entrar a la app
    Alert.alert('Bienvenida', 'Has ingresado al sistema de reservas');
    navigation.replace('MainTabs');  // replace evita que vuelva al login con el boton de atras
  }

  return (
    // KeyboardAvoidingView evita que el teclado tape los campos
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* al tocar fuera del teclado, se cierra */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          
          {/* logo del restaurante */}
          <Logo tamaño={80} />
          
          {/* titulos de la pantalla */}
          <Text style={styles.titulo}>PICAPOLLO PREMIUM</Text>
          <Text style={styles.subtitulo}>Sistema de Reservas - Empleadas</Text>
          
          {/* formulario de login */}
          <View style={styles.formContainer}>
            
            {/* campo para escribir el usuario */}
            <TextInput
              style={styles.input}
              placeholder="Usuario de empleada"
              placeholderTextColor="#888888"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"  // teclado con @ y .com
              autoCapitalize="none"          // no convierte a mayusculas
            />
            
            {/* campo para escribir la contraseña */}
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="#888888"
              value={password}
              onChangeText={setPassword}
              secureTextEntry               // oculta los caracteres con puntos
            />
            
            {/* boton para ingresar */}
            <BotonPersonalizado titulo="INGRESAR" alPresionar={handleLogin} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,                   // ocupa toda la pantalla
    justifyContent: 'center',  // centrar contenido verticalmente
    alignItems: 'center',      // centrar contenido horizontalmente
    padding: 20,
    backgroundColor: '#0A0A0A' // fondo negro
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#D4AF37',          // texto dorado
    marginBottom: 5,
    marginTop: 10
  },
  subtitulo: {
    fontSize: 14,
    color: '#AAAAAA',          // gris claro
    marginBottom: 40
  },
  formContainer: {
    width: '100%'              // que ocupe todo el ancho disponible
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#D4AF37',    // borde dorado
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#1A1A1A', // fondo gris oscuro
    fontSize: 16,
    color: '#FFFFFF'           // texto blanco
  }
});