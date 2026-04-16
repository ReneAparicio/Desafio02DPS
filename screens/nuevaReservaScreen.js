// pantalla para crear nueva reserva
// asigna mesa y mesero automaticamente segun personas

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
import BotonPersonalizado from '../components/botonPersonalizado';
import Logo from '../components/logo';

// contadores para llevar el numero de la siguiente mesa disponible
let contadorMesaPequeña = 1;   // mesas M1 a M10
let contadorMesaMediana = 11;  // mesas M11 a M20
let contadorMesaGrande = 21;   // mesas M21 a M25
let contadorMesaExtra = 26;    // mesas M26 a M30

// contadores para rotar a los meseros (van aumentando para que no toque el mismo siempre)
let contadorMeseroPequeña = 0;
let contadorMeseroMediana = 0;
let contadorMeseroGrande = 0;
let contadorMeseroExtra = 0;

// lista de meseros para mesas de 1-2 personas
const meserosPequeña = ['Carlos', 'Luis', 'José', 'Fernando', 'Miguel'];

// lista de meseros para mesas de 3-4 personas
const meserosMediana = ['Ana', 'María', 'Elena', 'Patricia', 'Silvia'];

// lista de meseros para mesas de 5-6 personas
const meserosGrande = ['Roberto', 'Francisco', 'Manuel', 'Óscar', 'Javier'];

// lista de meseros para mesas de 7 o mas personas
const meserosExtra = ['William', 'Mauricio'];

// funcion que asigna un mesero segun el tipo de mesa
function asignarMesero(tipoMesa) {
  let meseroAsignado = '';
  
  if (tipoMesa === 'pequeña') {
    // el % hace que se vayan rotando: 0,1,2,3,4,0,1,2...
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

// funcion que asigna mesa segun el numero de personas
function asignarMesaEspecifica(numeroPersonas) {
  // caso: 1 o 2 personas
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
  // caso: 3 o 4 personas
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
  // caso: 5 o 6 personas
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
  // caso: 7 o mas personas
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
  // estados para guardar lo que escribe la empleada
  const [nombreCliente, setNombreCliente] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [numeroPersonas, setNumeroPersonas] = useState('');
  const [mesaAsignada, setMesaAsignada] = useState('');
  const [numeroMesa, setNumeroMesa] = useState('');
  const [meseroAsignado, setMeseroAsignado] = useState('');

  // cuando cambia el numero de personas, se recalcula mesa y mesero
  function actualizarMesa(personas) {
    const personasNumero = parseInt(personas) || 0;
    const { mesaAsignada, numeroMesa, mesero } = asignarMesaEspecifica(personasNumero);
    setMesaAsignada(mesaAsignada);
    setNumeroMesa(numeroMesa);
    setMeseroAsignado(mesero);
  }

  // se ejecuta cada vez que la empleada escribe en el campo de personas
  function handlePersonasChange(texto) {
    setNumeroPersonas(texto);
    actualizarMesa(texto);
  }

  // limpiar todos los campos del formulario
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

  // guardar la reserva y enviarla al listado
  function guardarReserva() {
    // validar que ningun campo este vacio
    if (!nombreCliente.trim()) {
      Alert.alert('Error', 'El nombre del cliente es obligatorio');
      return;
    }
    if (!telefono.trim()) {
      Alert.alert('Error', 'El teléfono del cliente es obligatorio');
      return;
    }
    if (!fecha.trim()) {
      Alert.alert('Error', 'La fecha es obligatoria');
      return;
    }
    if (!hora.trim()) {
      Alert.alert('Error', 'La hora es obligatoria');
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

    // crear el objeto con los datos de la reserva
    const nuevaReserva = {
      id: Date.now(),           // id unico basado en la hora actual
      cliente: nombreCliente,
      telefono: telefono,
      fecha: fecha,
      hora: hora,
      personas: parseInt(numeroPersonas),
      numeroMesa: numeroMesa,
      mesa: mesaAsignada,
      mesero: meseroAsignado,
      estado: 'Confirmada'      // por defecto se confirma al registrar
    };

    // enviar la reserva a la pantalla de listado
    if (route.params?.onRegresar) {
      route.params.onRegresar(nuevaReserva);
    }

    // limpiar el formulario para la siguiente reserva
    limpiarFormulario();

    // mostrar mensaje de exito
    Alert.alert(
      'RESERVA REGISTRADA',
      `Cliente: ${nombreCliente}\nMesa: ${numeroMesa}\nMesero: ${meseroAsignado}\nPersonas: ${numeroPersonas}`,
      [
        { 
          text: 'Registrar otro', 
          onPress: () => limpiarFormulario()
        },
        { 
          text: 'Ver reservas', 
          onPress: () => navigation.goBack()
        }
      ]
    );
  }

  return (
    // KeyboardAvoidingView evita que el teclado tape los campos
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* tocar fuera del teclado lo cierra */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
          
          {/* logo y titulos */}
          <Logo tamaño={60} />
          <Text style={styles.titulo}>REGISTRAR CLIENTE</Text>
          <Text style={styles.subtitulo}>Ingrese los datos del cliente</Text>

          {/* formulario */}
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
              placeholder="Ej: 16/04/2026"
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

            {/* mostrar la mesa y mesero que se asignaron automaticamente */}
            {mesaAsignada !== '' && !mesaAsignada.includes('NO HAY') && (
              <View style={styles.mesaContainer}>
                <Text style={styles.mesaLabel}>MESA ASIGNADA</Text>
                <Text style={styles.mesaNumero}>{numeroMesa}</Text>
                <Text style={styles.mesaTipo}>{mesaAsignada}</Text>
                <Text style={styles.meseroNombre}>Mesero: {meseroAsignado}</Text>
              </View>
            )}

            {/* mensaje de error si no hay mesas disponibles */}
            {mesaAsignada.includes('NO HAY') && (
              <View style={styles.mesaContainerError}>
                <Text style={styles.mesaLabelError}>NO HAY MESAS DISPONIBLES</Text>
                <Text style={styles.mesaTipoError}>{mesaAsignada}</Text>
              </View>
            )}

            {/* boton para guardar la reserva */}
            <BotonPersonalizado titulo="REGISTRAR RESERVA" alPresionar={guardarReserva} />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',  // fondo negro
    padding: 20
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#D4AF37',  // dorado
    marginBottom: 5,
    marginTop: 10
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: '#AAAAAA',  // gris claro
    marginBottom: 30
  },
  formContainer: {
    marginTop: 10,
    paddingBottom: 50
  },
  label: {
    fontSize: 14,
    color: '#D4AF37',
    marginBottom: 5,
    marginTop: 10,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#1A1A1A',  // gris oscuro
    borderWidth: 1,
    borderColor: '#D4AF37',  // borde dorado
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#FFFFFF'  // texto blanco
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
    backgroundColor: '#3D1A1A',  // rojo oscuro para error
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