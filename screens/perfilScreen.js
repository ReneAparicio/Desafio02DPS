// pantalla de perfil de usuario

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Logo from '../components/logo';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Logo tamaño={70} />
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.membresia}>Membresia Gold</Text>
      </View>
      
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.valor}>Empleada Picapollo</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Usuario:</Text>
          <Text style={styles.valor}>empleada@picapollo.com</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Rol:</Text>
          <Text style={styles.valor}>Recepcionista</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Turno:</Text>
          <Text style={styles.valor}>Matutino</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Reservas registradas:</Text>
          <Text style={styles.valor}>12 hoy</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A'
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#D4AF37',
    marginBottom: 20
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D4AF37',
    letterSpacing: 2,
    marginTop: 10
  },
  membresia: {
    fontSize: 14,
    marginTop: 10,
    backgroundColor: '#D4AF37',
    color: '#0A0A0A',
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden'
  },
  card: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12
  },
  label: {
    fontSize: 16,
    color: '#AAAAAA'
  },
  valor: {
    fontSize: 16,
    color: '#D4AF37',
    fontWeight: 'bold'
  },
  divider: {
    height: 1,
    backgroundColor: '#D4AF37',
    opacity: 0.3
  }
});