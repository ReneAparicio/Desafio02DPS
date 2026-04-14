// pantalla de detalle que recibe parametros

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Logo from '../components/logo';

export default function DetalleScreen({ route }) {
  
  const reservaId = route.params?.reservaId;
  const reservaCliente = route.params?.reservaCliente;
  const reservaTelefono = route.params?.reservaTelefono;
  const reservaFecha = route.params?.reservaFecha;
  const reservaHora = route.params?.reservaHora;
  const reservaPersonas = route.params?.reservaPersonas;
  const reservaMesa = route.params?.reservaMesa;
  const reservaMesero = route.params?.reservaMesero;
  const reservaEstado = route.params?.reservaEstado;

  if (!reservaId) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Error: No se recibieron datos de la reserva</Text>
      </View>
    );
  }

  let colorEstado = '#D4AF37';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Logo tamaño={50} />
        <Text style={styles.titulo}>DETALLE DE RESERVA</Text>
      </View>
      
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>ID de Reserva:</Text>
          <Text style={styles.valor}>#{reservaId}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Cliente:</Text>
          <Text style={styles.valor}>{reservaCliente}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Telefono:</Text>
          <Text style={styles.valor}>{reservaTelefono}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Fecha:</Text>
          <Text style={styles.valor}>{reservaFecha}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Hora:</Text>
          <Text style={styles.valor}>{reservaHora}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Personas:</Text>
          <Text style={styles.valor}>{reservaPersonas}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Mesa:</Text>
          <Text style={styles.valor}>{reservaMesa}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Mesero:</Text>
          <Text style={styles.valor}>{reservaMesero}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.row}>
          <Text style={styles.label}>Estado:</Text>
          <Text style={[styles.valor, { color: colorEstado, fontWeight: 'bold' }]}>
            {reservaEstado}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A'
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#D4AF37',
    marginBottom: 20
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    letterSpacing: 1,
    marginTop: 5
  },
  card: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',
    marginBottom: 20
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
  },
  error: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 50
  }
});