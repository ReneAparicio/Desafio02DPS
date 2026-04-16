// pantalla de listado de reservas

import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';
import ModalEstado from '../components/modalEstado';

// datos de ejemplo para mostrar al iniciar la app
const reservasIniciales = [
  { id: 1, cliente: 'Juan Perez', telefono: '7000-1111', fecha: '16/04/2026', hora: '12:00 PM', personas: 4, numeroMesa: 'M11', mesero: 'Kevin', estado: 'Confirmada' },
  { id: 2, cliente: 'Maria Gomez', telefono: '7000-2222', fecha: '16/04/2026', hora: '7:00 PM', personas: 2, numeroMesa: 'M1', mesero: 'Carlos', estado: 'Confirmada' },
  { id: 3, cliente: 'Carlos Lopez', telefono: '7000-3333', fecha: '16/04/2026', hora: '1:00 PM', personas: 6, numeroMesa: 'M21', mesero: 'Roberto', estado: 'Confirmada' },
];

export default function ListadoScreen({ navigation }) {
  // guardar las reservas en el estado
  const [reservas, setReservas] = useState(reservasIniciales);
  // controlar si la ventana de cambiar estado esta abierta
  const [modalVisible, setModalVisible] = useState(false);
  // guardar cual reserva se va a modificar
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  // ir a la pantalla de detalle y pasar los datos de la reserva
  function irADetalle(reserva) {
    navigation.navigate('Detalle', {
      reservaId: reserva.id,
      reservaCliente: reserva.cliente,
      reservaTelefono: reserva.telefono,
      reservaFecha: reserva.fecha,
      reservaHora: reserva.hora,
      reservaPersonas: reserva.personas,
      reservaMesa: reserva.numeroMesa,
      reservaMesero: reserva.mesero,
      reservaEstado: reserva.estado
    });
  }

  // agregar una nueva reserva al listado
  function agregarReserva(nuevaReserva) {
    setReservas([nuevaReserva, ...reservas]);  // la nueva reserva va al inicio
    Alert.alert('RESERVA REGISTRADA', `Cliente: ${nuevaReserva.cliente}\nMesa: ${nuevaReserva.numeroMesa}`);
  }

  // abrir la pantalla para crear nueva reserva
  function crearNuevaReserva() {
    navigation.navigate('NuevaReserva', { onRegresar: agregarReserva });
  }

  // abrir la ventana para cambiar el estado de una reserva
  function abrirModalEstado(reserva) {
    setReservaSeleccionada(reserva);
    setModalVisible(true);
  }

  // cambiar el estado de la reserva seleccionada
  function cambiarEstado(nuevoEstado) {
    if (reservaSeleccionada) {
      // actualizar solo la reserva que se selecciono
      const reservasActualizadas = reservas.map(reserva =>
        reserva.id === reservaSeleccionada.id ? { ...reserva, estado: nuevoEstado } : reserva
      );
      setReservas(reservasActualizadas);
      Alert.alert('Estado actualizado', `La reserva ahora está ${nuevoEstado}`);
    }
    setModalVisible(false);
  }

  // definir color segun el estado de la reserva
  function getColorEstado(estado) {
    if (estado === 'Confirmada') return '#D4AF37';  // dorado
    if (estado === 'Pendiente') return '#FFA500';   // naranja
    return '#666666';  // gris para cancelada
  }

  // dibujar cada tarjeta de reserva
  function renderizarReserva({ item }) {
    const colorEstado = getColorEstado(item.estado);

    return (
      <TouchableOpacity style={styles.tarjeta} onPress={() => irADetalle(item)}>
        {/* encabezado de la tarjeta: nombre y boton de estado */}
        <View style={styles.tarjetaHeader}>
          <Text style={styles.clienteNombre}>{item.cliente}</Text>
          <TouchableOpacity 
            style={[styles.estadoBoton, { backgroundColor: colorEstado + '20' }]}
            onPress={() => abrirModalEstado(item)}
          >
            <Text style={[styles.estadoTexto, { color: colorEstado }]}>{item.estado}</Text>
          </TouchableOpacity>
        </View>
        {/* informacion de la reserva */}
        <Text style={styles.info}>Telefono: {item.telefono}</Text>
        <Text style={styles.info}>Fecha: {item.fecha} - {item.hora}</Text>
        <Text style={styles.info}>Personas: {item.personas} | Mesa: {item.numeroMesa}</Text>
        <Text style={styles.info}>Mesero: {item.mesero}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {/* encabezado con logo y titulo */}
      <View style={styles.headerLista}>
        <Logo tamaño={40} />
        <Text style={styles.titulo}>RESERVAS ACTIVAS</Text>
      </View>
      
      {/* boton para crear nueva reserva */}
      <BotonPersonalizado titulo="NUEVA RESERVA" alPresionar={crearNuevaReserva} />
      
      {/* lista de reservas usando FlatList para buen rendimiento */}
      <FlatList
        data={reservas}
        renderItem={renderizarReserva}
        keyExtractor={(item) => item.id.toString()}  // cada reserva necesita un id unico
        showsVerticalScrollIndicator={false}
        style={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay reservas registradas</Text>
        }
      />

      {/* ventana flotante para cambiar el estado */}
      <ModalEstado
        visible={modalVisible}
        estadoActual={reservaSeleccionada?.estado}
        onCerrar={() => setModalVisible(false)}
        onGuardar={cambiarEstado}
      />
    </View>
  );
}

// estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0A0A0A'  // fondo negro
  },
  headerLista: {
    flexDirection: 'row',  // poner logo y titulo en horizontal
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#D4AF37',  // dorado
    letterSpacing: 1,
    marginLeft: 10
  },
  lista: {
    marginTop: 10
  },
  tarjeta: {
    backgroundColor: '#1A1A1A',  // gris oscuro
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D4AF37'  // borde dorado
  },
  tarjetaHeader: {
    flexDirection: 'row',  // nombre a la izquierda, estado a la derecha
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