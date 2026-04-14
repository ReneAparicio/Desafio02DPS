// pantalla para crear nueva reserva
// asigna mesa y mesero automaticamente segun personas

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';

// CONTADORES PARA MESAS
let contadorMesaPequeña = 1;
let contadorMesaMediana = 11;
let contadorMesaGrande = 21;
let contadorMesaExtra = 26;

// CONTADORES PARA MESEROS (rotación)
let contadorMeseroPequeña = 0;
let contadorMeseroMediana = 0;
let contadorMeseroGrande = 0;
let contadorMeseroExtra = 0;

// MESEROS PARA MESAS PEQUEÑAS (1-2 personas)
const meserosPequeña = ['Carlos', 'Luis', 'José', 'Fernando', 'Miguel'];

// MESEROS PARA MESAS MEDIANAS (3-4 personas)
const meserosMediana = ['Ana', 'María', 'Elena', 'Patricia', 'Silvia'];

// MESEROS PARA MESAS GRANDES (5-6 personas)
const meserosGrande = ['Roberto', 'Francisco', 'Manuel', 'Óscar', 'Javier'];

// MESEROS PARA MESAS EXTRA GRANDES (7+ personas)
const meserosExtra = ['William', 'Mauricio'];

function asignarMesero(tipoMesa) {
  let meseroAsignado = '';
  
  if (tipoMesa === 'pequeña') {
    meseroAsignado = meserosPequeña[contadorMeseroPequeña % meserosPequeña.length];
    contadorMeseroPequeña++;
  } 
  else if (tipoMesa === 'mediana') {
    meseroAsignado = meserosMediana[contadorMeseroMediana % meserosMediana.length];
    contadorMeseroMediana++;
  } 
  else if (tipoMesa === 'grande') {
    meseroAsignado = meserosGrande[contadorMeseroGrande % meserosGrande.length];
    contadorMeseroGrande++;
  } 
  else {
    meseroAsignado = meserosExtra[contadorMeseroExtra % meserosExtra.length];
    contadorMeseroExtra++;
  }
  
  return meseroAsignado;
}

function asignarMesaEspecifica(numeroPersonas) {
  if (numeroPersonas <= 2) {
    if (contadorMesaPequeña <= 10) {
      const numMesa = contadorMesaPequeña;
      contadorMesaPequeña++;
      const mesero = asignarMesero('pequeña');
      return { 
        mesaAsignada: `Mesa Pequeña - M${numMesa} (Zona Ventana)`, 
        numeroMesa: `M${numMesa}`,
        mesero: mesero
      };
    } else {
      return { mesaAsignada: 'NO HAY MESAS PEQUEÑAS DISPONIBLES', numeroMesa: '', mesero: '' };
    }
  } 
  else if (numeroPersonas <= 4) {
    if (contadorMesaMediana <= 20) {
      const numMesa = contadorMesaMediana;
      contadorMesaMediana++;
      const mesero = asignarMesero('mediana');
      return { 
        mesaAsignada: `Mesa Mediana - M${numMesa} (Zona VIP)`, 
        numeroMesa: `M${numMesa}`,
        mesero: mesero
      };
    } else {
      return { mesaAsignada: 'NO HAY MESAS MEDIANAS DISPONIBLES', numeroMesa: '', mesero: '' };
    }
  } 
  else if (numeroPersonas <= 6) {
    if (contadorMesaGrande <= 25) {
      const numMesa = contadorMesaGrande;
      contadorMesaGrande++;
      const mesero = asignarMesero('grande');
      return { 
        mesaAsignada: `Mesa Grande - M${numMesa} (Terraza)`, 
        numeroMesa: `M${numMesa}`,
        mesero: mesero
      };
    } else {
      return { mesaAsignada: 'NO HAY MESAS GRANDES DISPONIBLES', numeroMesa: '', mesero: '' };
    }
  } 
  else {
    if (contadorMesaExtra <= 30) {
      const numMesa = contadorMesaExtra;
      contadorMesaExtra++;
      const mesero = asignarMesero('extra');
      return { 
        mesaAsignada: `Mesa Extra Grande - M${numMesa} (Salon Privado)`, 
        numeroMesa: `M${numMesa}`,
        mesero: mesero
      };
    } else {
      return { mesaAsignada: 'NO HAY MESAS EXTRA GRANDES DISPONIBLES', numeroMesa: '', mesero: '' };
    }
  }
}

export default function NuevaReservaScreen({ navigation, route }) {
  const [nombreCliente, setNombreCliente] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [numeroPersonas, setNumeroPersonas] = useState('');
  const [mesaAsignada, setMesaAsignada] = useState('');
  const [numeroMesa, setNumeroMesa] = useState('');
  const [meseroAsignado, setMeseroAsignado] = useState('');

  function actualizarMesa(personas) {
    const personasNumero = parseInt(personas) || 0;
    const { mesaAsignada, numeroMesa, mesero } = asignarMesaEspecifica(personasNumero);
    setMesaAsignada(mesaAsignada);
    setNumeroMesa(numeroMesa);
    setMeseroAsignado(mesero);
  }

  function handlePersonasChange(texto) {
    setNumeroPersonas(texto);
    actualizarMesa(texto);
  }

  function limpiarFormulario() {
    setNombreCliente('');
    setTelefono('');
    setFecha('');
    setHora('');
    setNumeroPersonas('');
    setMesaAsignada('');
    setNumeroMesa('');
    setMeseroAsignado('');
  }

  function guardarReserva() {
    // VALIDAR CAMPOS UNO POR UNO
    if (!nombreCliente.trim()) {
      Alert.alert('Error', 'El nombre del cliente es obligatorio');
      return;
    }
    if (!telefono.trim()) {
      Alert.alert('Error', 'El teléfono del cliente es obligatorio');
      return;
    }
    if (!fecha.trim()) {
      Alert.alert('Error', 'La fecha es obligatoria (Ej: 15/04/2026)');
      return;
    }
    if (!hora.trim()) {
      Alert.alert('Error', 'La hora es obligatoria (Ej: 19:00)');
      return;
    }
    if (!numeroPersonas || parseInt(numeroPersonas) <= 0) {
      Alert.alert('Error', 'El número de personas debe ser mayor a 0');
      return;
    }
    if (mesaAsignada.includes('NO HAY')) {
      Alert.alert('Error', mesaAsignada);
      return;
    }

    // CREAR RESERVA
    const nuevaReserva = {
      id: Date.now(),
      cliente: nombreCliente,
      telefono: telefono,
      fecha: fecha,
      hora: hora,
      personas: parseInt(numeroPersonas),
      mesa: mesaAsignada,
      numeroMesa: numeroMesa,
      mesero: meseroAsignado,
      estado: 'Confirmada'
    };

    // VERIFICAR QUE EXISTA LA FUNCION Y EJECUTARLA
    if (route.params?.onRegresar) {
      route.params.onRegresar(nuevaReserva);
    } else {
      console.log('ERROR: No se encontró la función onRegresar');
    }

    // LIMPIAR FORMULARIO
    limpiarFormulario();

    // MOSTRAR ALERTA DE EXITO
    Alert.alert(
      'RESERVA REGISTRADA',
      `Cliente: ${nombreCliente}\nMesa: ${numeroMesa}\nMesero: ${meseroAsignado}\nPersonas: ${numeroPersonas}\nFecha: ${fecha}\nHora: ${hora}`,
      [
        { 
          text: 'Registrar otro cliente', 
          onPress: () => limpiarFormulario(),
          style: 'default'
        },
        { 
          text: 'Ver reservas', 
          onPress: () => navigation.goBack(),
          style: 'cancel'
        }
      ]
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Logo tamaño={60} />
      <Text style={styles.titulo}>REGISTRAR CLIENTE</Text>
      <Text style={styles.subtitulo}>Ingrese los datos del cliente</Text>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Nombre del Cliente</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Juan Perez"
          placeholderTextColor="#888888"
          value={nombreCliente}
          onChangeText={setNombreCliente}
        />

        <Text style={styles.label}>Teléfono</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 7000-1234"
          placeholderTextColor="#888888"
          value={telefono}
          onChangeText={setTelefono}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Fecha (DD/MM/AAAA)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 15/04/2026"
          placeholderTextColor="#888888"
          value={fecha}
          onChangeText={setFecha}
        />

        <Text style={styles.label}>Hora (HH:MM)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 19:00"
          placeholderTextColor="#888888"
          value={hora}
          onChangeText={setHora}
        />

        <Text style={styles.label}>Número de Personas</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 4"
          placeholderTextColor="#888888"
          value={numeroPersonas}
          onChangeText={handlePersonasChange}
          keyboardType="numeric"
        />

        {mesaAsignada !== '' && !mesaAsignada.includes('NO HAY') && (
          <View style={styles.mesaContainer}>
            <Text style={styles.mesaLabel}>🪑 MESA ASIGNADA</Text>
            <Text style={styles.mesaNumero}>{numeroMesa}</Text>
            <Text style={styles.mesaTipo}>{mesaAsignada}</Text>
            <Text style={styles.meseroNombre}>Mesero: {meseroAsignado}</Text>
          </View>
        )}

        {mesaAsignada.includes('NO HAY') && (
          <View style={styles.mesaContainerError}>
            <Text style={styles.mesaLabelError}>NO HAY MESAS DISPONIBLES</Text>
            <Text style={styles.mesaTipoError}>{mesaAsignada}</Text>
          </View>
        )}

        <BotonPersonalizado titulo="REGISTRAR RESERVA" alPresionar={guardarReserva} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    padding: 20
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 5,
    marginTop: 10
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: '#AAAAAA',
    marginBottom: 30
  },
  formContainer: {
    marginTop: 10
  },
  label: {
    fontSize: 14,
    color: '#D4AF37',
    marginBottom: 5,
    marginTop: 10,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#FFFFFF'
  },
  mesaContainer: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#D4AF37',
    alignItems: 'center'
  },
  mesaContainerError: {
    backgroundColor: '#3D1A1A',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FF0000',
    alignItems: 'center'
  },
  mesaLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 5
  },
  mesaLabelError: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF0000',
    marginBottom: 5
  },
  mesaNumero: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginVertical: 5
  },
  mesaTipo: {
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center'
  },
  mesaTipoError: {
    fontSize: 14,
    color: '#FF6666',
    textAlign: 'center'
  },
  meseroNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginTop: 10,
    textAlign: 'center'
  }
});