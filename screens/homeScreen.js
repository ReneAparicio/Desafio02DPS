// pantalla home para la empleada

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Logo from '../components/logo';

export default function HomeScreen() {
  const [reservasHoy, setReservasHoy] = useState(8);
  const [mesasOcupadas, setMesasOcupadas] = useState(12);
  const [proximasReservas, setProximasReservas] = useState([
    { hora: '12:00 PM', cliente: 'Juan Perez', personas: 4 },
    { hora: '1:00 PM', cliente: 'Maria Gomez', personas: 2 },
    { hora: '2:30 PM', cliente: 'Carlos Lopez', personas: 6 }
  ]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Logo tamaño={60} />
        <Text style={styles.titulo}>Bienvenida, Empleada</Text>
        <Text style={styles.fecha}>{new Date().toLocaleDateString()}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumero}>{reservasHoy}</Text>
          <Text style={styles.statLabel}>Reservas para hoy</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumero}>{mesasOcupadas}</Text>
          <Text style={styles.statLabel}>Mesas ocupadas ahora</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitulo}>Proximas reservas</Text>
        {proximasReservas.map((reserva, index) => (
          <View key={index} style={styles.reservaItem}>
            <View style={styles.horaContainer}>
              <Text style={styles.horaTexto}>{reserva.hora}</Text>
            </View>
            <View style={styles.reservaInfo}>
              <Text style={styles.clienteNombre}>{reserva.cliente}</Text>
              <Text style={styles.clientePersonas}>{reserva.personas} personas</Text>
            </View>
          </View>
        ))}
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
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#D4AF37',
    marginBottom: 20
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4AF37',
    letterSpacing: 1,
    marginTop: 5
  },
  fecha: {
    fontSize: 14,
    color: '#AAAAAA',
    marginTop: 5
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20
  },
  statCard: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  statNumero: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  statLabel: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 5,
    textAlign: 'center'
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20
  },
  sectionTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 15
  },
  reservaItem: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  horaContainer: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    justifyContent: 'center',
    marginRight: 15
  },
  horaTexto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0A0A0A'
  },
  reservaInfo: {
    flex: 1
  },
  clienteNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },
  clientePersonas: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 2
  },
  tipsContainer: {
    marginHorizontal: 20,
    marginBottom: 30,
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  tipsTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 10
  },
  tipsTexto: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 5
  }
});