// componente modal para cambiar el estado de una reserva

import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';

export default function ModalEstado({ visible, estadoActual, onCerrar, onGuardar }) {
  const [estadoSeleccionado, setEstadoSeleccionado] = useState(estadoActual);

  const opcionesEstado = [
    { nombre: 'Confirmada', color: '#D4AF37' },
    { nombre: 'Pendiente', color: '#FFA500' },
    { nombre: 'Cancelada', color: '#666666' }
  ];

  function guardar() {
    onGuardar(estadoSeleccionado);
    onCerrar();
  }

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCerrar}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.titulo}>Cambiar Estado</Text>
          <Text style={styles.subtitulo}>Seleccione el nuevo estado</Text>

          {opcionesEstado.map((opcion) => (
            <TouchableOpacity
              key={opcion.nombre}
              style={[
                styles.opcion,
                estadoSeleccionado === opcion.nombre && styles.opcionSeleccionada,
                { borderColor: opcion.color }
              ]}
              onPress={() => setEstadoSeleccionado(opcion.nombre)}
            >
              <View style={[styles.circulo, { backgroundColor: opcion.color }]} />
              <Text style={styles.opcionTexto}>{opcion.nombre}</Text>
              {estadoSeleccionado === opcion.nombre && (
                <Text style={styles.check}>✓</Text>
              )}
            </TouchableOpacity>
          ))}

          <View style={styles.botones}>
            <TouchableOpacity style={styles.botonCancelar} onPress={onCerrar}>
              <Text style={styles.botonTextoCancelar}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botonGuardar} onPress={guardar}>
              <Text style={styles.botonTextoGuardar}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modal: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 5
  },
  subtitulo: {
    fontSize: 14,
    color: '#AAAAAA',
    textAlign: 'center',
    marginBottom: 20
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333333'
  },
  opcionSeleccionada: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37'
  },
  circulo: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 10
  },
  opcionTexto: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1
  },
  check: {
    fontSize: 18,
    color: '#0A0A0A',
    fontWeight: 'bold'
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  botonCancelar: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#333333',
    marginRight: 10,
    alignItems: 'center'
  },
  botonGuardar: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#D4AF37',
    marginLeft: 10,
    alignItems: 'center'
  },
  botonTextoCancelar: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  botonTextoGuardar: {
    color: '#0A0A0A',
    fontWeight: 'bold'
  }
});