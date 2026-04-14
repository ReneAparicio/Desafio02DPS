// pantalla de listado de reservas

import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';
import ModalEstado from '../components/modalEstado';

const reservasIniciales = [
  { id: 1, cliente: 'Juan Perez', telefono: '7000-1111', fecha: '15/04/2026', hora: '12:00 PM', personas: 4, mesa: 'M11', mesero: 'Ana', estado: 'Confirmada' },
  { id: 2, cliente: 'Maria Gomez', telefono: '7000-2222', fecha: '15/04/2026', hora: '7:00 PM', personas: 2, mesa: 'M1', mesero: 'Carlos', estado: 'Confirmada' },
  { id: 3, cliente: 'Carlos Lopez', telefono: '7000-3333', fecha: '16/04/2026', hora: '1:00 PM', personas: 6, mesa: 'M21', mesero: 'Roberto', estado: 'Confirmada' },
];

export default function ListadoScreen({ navigation }) {
  const [reservas, setReservas] = useState(reservasIniciales);
  const [modalVisible, setModalVisible] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  function irADetalle(reserva) {
    navigation.navigate('Detalle', {
      reservaId: reserva.id,
      reservaCliente: reserva.cliente,
      reservaTelefono: reserva.telefono,
      reservaFecha: reserva.fecha,
      reservaHora: reserva.hora,
      reservaPersonas: reserva.personas,
      reservaMesa: reserva.mesa,
      reservaMesero: reserva.mesero,
      reservaEstado: reserva.estado
    });
  }

  // FUNCION QUE AGREGA LA RESERVA Y MUESTRA ALERTA
  function agregarReserva(nuevaReserva) {
    console.log('Agregando reserva:', nuevaReserva); // para debug
    setReservas([nuevaReserva, ...reservas]);
    
    // ALERTA DE EXITO
    Alert.alert(
      'RESERVA REGISTRADA',
      `Cliente: ${nuevaReserva.cliente}\nMesa: ${nuevaReserva.numeroMesa}\nMesero: ${nuevaReserva.mesero}\nPersonas: ${nuevaReserva.personas}`,
      [{ text: 'OK', style: 'default' }]
    );
  }

  function crearNuevaReserva() {
    navigation.navigate('NuevaReserva', { onRegresar: agregarReserva });
  }

  function abrirModalEstado(reserva) {
    setReservaSeleccionada(reserva);
    setModalVisible(true);
  }

  function cambiarEstado(nuevoEstado) {
    if (reservaSeleccionada) {
      const reservasActualizadas = reservas.map(reserva =>
        reserva.id === reservaSeleccionada.id
          ? { ...reserva, estado: nuevoEstado }
          : reserva
      );
      setReservas(reservasActualizadas);
      
      Alert.alert(
        'ESTADO ACTUALIZADO',
        `La reserva de ${reservaSeleccionada.cliente} ahora está ${nuevoEstado}`,
        [{ text: 'OK', style: 'default' }]
      );
    }
  }

  function getColorEstado(estado) {
    if (estado === 'Confirmada') return '#D4AF37';
    if (estado === 'Pendiente') return '#FFA500';
    return '#666666';
  }

  function renderizarReserva({ item }) {
    const colorEstado = getColorEstado(item.estado);

    return (
      <TouchableOpacity style={styles.tarjeta} onPress={() => irADetalle(item)}>
        <View style={styles.tarjetaHeader}>
          <Text style={styles.clienteNombre}>{item.cliente}</Text>
          <TouchableOpacity 
            style={[styles.estadoBoton, { backgroundColor: colorEstado + '20' }]}
            onPress={() => abrirModalEstado(item)}
          >
            <Text style={[styles.estadoTexto, { color: colorEstado }]}>{item.estado}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.info}>{item.telefono}</Text>
        <Text style={styles.info}>{item.fecha} - {item.hora}</Text>
        <Text style={styles.info}>{item.personas} personas | Mesa {item.mesa}</Text>
        <Text style={styles.info}>Mesero: {item.mesero}</Text>
      </TouchableOpacity>
    );
  }

  const mesasOcupadas = reservas.length;
  const mesasDisponibles = 30 - mesasOcupadas;

  return (
    <View style={styles.container}>
      <View style={styles.headerLista}>
        <Logo tamaño={40} />
        <Text style={styles.titulo}>RESERVAS ACTIVAS</Text>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumero}>{mesasOcupadas}</Text>
          <Text style={styles.statLabel}>Mesas Ocupadas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumero}>{mesasDisponibles}</Text>
          <Text style={styles.statLabel}>Mesas Disponibles</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumero}>30</Text>
          <Text style={styles.statLabel}>Total Mesas</Text>
        </View>
      </View>
      
      <BotonPersonalizado titulo="+ NUEVA RESERVA" alPresionar={crearNuevaReserva} />
      
      <FlatList
        data={reservas}
        renderItem={renderizarReserva}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        style={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay reservas registradas</Text>
        }
      />

      <ModalEstado
        visible={modalVisible}
        estadoActual={reservaSeleccionada?.estado}
        onCerrar={() => setModalVisible(false)}
        onGuardar={cambiarEstado}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0A0A0A'
  },
  headerLista: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#D4AF37',
    letterSpacing: 1,
    marginLeft: 10
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  statBox: {
    backgroundColor: '#1A1A1A',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  statNumero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  statLabel: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 5
  },
  lista: {
    marginTop: 10
  },
  tarjeta: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  tarjetaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  clienteNombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  estadoBoton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },
  estadoTexto: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  info: {
    fontSize: 14,
    color: '#CCCCCC',
    marginTop: 3
  },
  vacio: {
    textAlign: 'center',
    color: '#AAAAAA',
    marginTop: 50,
    fontSize: 16
  }
});