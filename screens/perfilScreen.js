// pantalla de perfil de usuario

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Logo from '../components/logo';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      {/* encabezado con logo, titulo y sede */}
      <View style={styles.header}>
        <Logo tamaño={70} />
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.membresia}>Soyapango</Text>  {/* sede del restaurante */}
      </View>

      {/* tarjeta con la informacion de la empleada */}
      <View style={styles.card}>
        
        {/* fila: nombre */}
        <View style={styles.row}>
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.valor}>Empleada Picapollo</Text>
        </View>
        <View style={styles.divider} />  {/* linea separadora */}
        
        {/* fila: usuario */}
        <View style={styles.row}>
          <Text style={styles.label}>Usuario:</Text>
          <Text style={styles.valor}>empleada@picapollo.com</Text>
        </View>
        <View style={styles.divider} />
        
        {/* fila: rol */}
        <View style={styles.row}>
          <Text style={styles.label}>Rol:</Text>
          <Text style={styles.valor}>Recepcionista</Text>
        </View>
        <View style={styles.divider} />
        
        {/* fila: turno */}
        <View style={styles.row}>
          <Text style={styles.label}>Turno:</Text>
          <Text style={styles.valor}>Matutino</Text>
        </View>
        <View style={styles.divider} />
        
        {/* fila: reservas registradas hoy */}
        <View style={styles.row}>
          <Text style={styles.label}>Reservas registradas:</Text>
          <Text style={styles.valor}>3 hoy</Text>
        </View>
      </View>
    </View>
  );
}

// estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',  // fondo negro
  },
  header: {
    alignItems: 'center',  // centrar contenido
    paddingVertical: 30,
    borderBottomWidth: 1,  // linea abajo
    borderBottomColor: '#D4AF37',  // linea dorada
    marginBottom: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D4AF37',  // texto dorado
    letterSpacing: 2,
    marginTop: 10,
  },
  membresia: {
    fontSize: 14,
    marginTop: 10,
    backgroundColor: '#D4AF37',  // fondo dorado
    color: '#0A0A0A',  // texto negro
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderRadius: 20,  // bordes redondeados
    overflow: 'hidden',
  },
  card: {
    backgroundColor: '#1A1A1A',  // gris oscuro
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',  // borde dorado
  },
  row: {
    flexDirection: 'row',  // poner label y valor en la misma linea
    justifyContent: 'space-between',  // uno a la izquierda, otro a la derecha
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    color: '#AAAAAA',  // gris claro
  },
  valor: {
    fontSize: 16,
    color: '#D4AF37',  // dorado
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#D4AF37',
    opacity: 0.3,  // linea dorada transparente
  },
});