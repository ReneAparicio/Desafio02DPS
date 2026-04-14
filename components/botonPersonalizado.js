// componente reutilizable para botones con estilo premium
// colores: dorado para botones principales, gris para secundarios

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BotonPersonalizado({ 
  titulo, 
  alPresionar, 
  variante = "principal",  // principal = dorado, secundario = gris
  deshabilitado = false 
}) {
  
  // seleccionar estilos segun la variante
  let colorFondo = '';
  let colorTexto = '';
  
  if (variante === "principal") {
    colorFondo = '#D4AF37';  // dorado
    colorTexto = '#0A0A0A';  // negro
  } else {
    colorFondo = '#2A2A2A';  // gris oscuro
    colorTexto = '#D4AF37';  // dorado
  }
  
  return (
    <TouchableOpacity 
      style={[styles.boton, { backgroundColor: colorFondo }, deshabilitado && styles.deshabilitado]} 
      onPress={alPresionar}
      disabled={deshabilitado}
    >
      <Text style={[styles.texto, { color: colorTexto }]}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
    width: '100%',
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  texto: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  deshabilitado: {
    opacity: 0.5
  }
});