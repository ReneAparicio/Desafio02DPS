// componente reutilizable para mostrar una reserva
// muestra el numero de mesa destacado

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function TarjetaReserva({ reserva, alPresionar }) {
  
  let colorEstado = '';
  if (reserva.estado === 'Confirmada') colorEstado = '#D4AF37';
  else if (reserva.estado === 'Pendiente') colorEstado = '#FFA500';
  else colorEstado = '#666666';

  return (
    <TouchableOpacity style={styles.tarjeta} onPress={alPresionar}>
      <View style={styles.headerTarjeta}>
        <View>
          <Text style={styles.cliente}>{reserva.cliente}</Text>
          <Text style={styles.telefono}>📞 {reserva.telefono || 'Sin telefono'}</Text>
        </View>
        <View style={styles.mesaBadge}>
          <Text style={styles.mesaNumero}>{reserva.numeroMesa || reserva.mesa.split(' - ')[1]}</Text>
        </View>
      </View>
      
      <Text style={styles.info}>📅 {reserva.fecha} - {reserva.hora}</Text>
      <Text style={styles.info}>👥 {reserva.personas} personas</Text>
      
      <View style={styles.estadoContainer}>
        <View style={[styles.estadoBadge, { backgroundColor: colorEstado + '20' }]}>
          <Text style={[styles.estado, { color: colorEstado }]}>{reserva.estado}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  headerTarjeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  cliente: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  telefono: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 2
  },
  mesaBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20
  },
  mesaNumero: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0A0A0A'
  },
  info: {
    fontSize: 14,
    color: '#AAAAAA',
    marginTop: 5
  },
  estadoContainer: {
    alignItems: 'flex-start',
    marginTop: 8
  },
  estadoBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20
  },
  estado: {
    fontSize: 12,
    fontWeight: 'bold'
  }
});