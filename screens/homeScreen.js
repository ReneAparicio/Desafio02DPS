// pantalla home para la empleada
// muestra 3 promociones del dia para que la empleada recomiende

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import Logo from '../components/logo';

// importar las 3 imagenes de promociones
const promo1 = require('../assets/promo1.jpg');
const promo2 = require('../assets/promo2.jpg');
const promo3 = require('../assets/promo3.jpg');

export default function HomeScreen() {
  // estado para saber cual promocion esta activa (0, 1 o 2)
  const [promoActiva, setPromoActiva] = useState(0);

  // lista de las 3 promociones con su imagen y texto
  const promociones = [
    { id: 0, imagen: promo1, titulo: 'pollocrunch', descripcion: 'Apartir de las 11 a.m.', texto: 'Recomendable' },
    { id: 1, imagen: promo2, titulo: 'COMBO FAMILIAR', descripcion: 'El cumbo de pollo para la familia', texto: 'Ideal para familias de 4 a 6 personas' },
    { id: 2, imagen: promo3, titulo: 'Hamburguesa de pollo', descripcion: 'soda - papas', texto: 'La novedad' }
  ];

  // funcion para cambiar entre promociones (siguiente o anterior)
  function cambiarPromocion(direccion) {
    if (direccion === 'siguiente') {
      // si hay siguiente, avanza, si no vuelve a la primera
      if (promoActiva < promociones.length - 1) {
        setPromoActiva(promoActiva + 1);
      } else {
        setPromoActiva(0);
      }
    } else {
      // si hay anterior, retrocede, si no va a la ultima
      if (promoActiva > 0) {
        setPromoActiva(promoActiva - 1);
      } else {
        setPromoActiva(promociones.length - 1);
      }
    }
  }

  return (
    <ScrollView style={styles.container}>
      {/* encabezado con logo, titulo y fecha actual */}
      <View style={styles.header}>
        <Logo tamaño={60} />
        <Text style={styles.titulo}>Bienvenida, Empleada</Text>
        <Text style={styles.fecha}>{new Date().toLocaleDateString()}</Text>
      </View>

      {/* seccion de promociones con carrusel */}
      <View style={styles.promocionContainer}>
        <Text style={styles.promocionTitulo}>PROMOCIONES DEL DIA</Text>
        
        {/* imagen de la promocion actual */}
        <Image 
          source={promociones[promoActiva].imagen}
          style={styles.promocionImagen}
          resizeMode="cover"
        />
        
        {/* informacion de la promocion actual */}
        <View style={styles.promocionInfo}>
          <Text style={styles.promocionNombre}>{promociones[promoActiva].titulo}</Text>
          <Text style={styles.promocionDescripcion}>{promociones[promoActiva].descripcion}</Text>
          <Text style={styles.promocionTexto}>{promociones[promoActiva].texto}</Text>
        </View>

        {/* botones para cambiar de promocion */}
        <View style={styles.promocionBotones}>
          <TouchableOpacity 
            style={styles.botonPromo} 
            onPress={() => cambiarPromocion('anterior')}
          >
            <Text style={styles.botonPromoTexto}>◀ Anterior</Text>
          </TouchableOpacity>
          
          {/* indicador de cual promocion vas (ej: 1/3) */}
          <Text style={styles.promocionIndicador}>
            {promoActiva + 1} / {promociones.length}
          </Text>
          
          <TouchableOpacity 
            style={styles.botonPromo} 
            onPress={() => cambiarPromocion('siguiente')}
          >
            <Text style={styles.botonPromoTexto}>Siguiente ▶</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* tips utiles para la empleada */}
      <View style={styles.tipContainer}>
        <Text style={styles.tipTitulo}>Tips del dia</Text>
        <Text style={styles.tipTexto}>• Recorda confirmar los datos del cliente</Text>
        <Text style={styles.tipTexto}>• Las mesas se asignan automaticamente</Text>
        <Text style={styles.tipTexto}>• Podes cambiar el estado de cada reserva</Text>
        <Text style={styles.tipTexto}>• Recomenda las promociones a los clientes</Text>
      </View>
    </ScrollView>
  );
}

// estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A'  // fondo negro
  },
  header: {
    alignItems: 'center',  // centrar horizontalmente
    paddingVertical: 25,
    borderBottomWidth: 1,  // linea abajo
    borderBottomColor: '#D4AF37',  // linea dorada
    marginBottom: 20
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4AF37',  // texto dorado
    letterSpacing: 1,
    marginTop: 5
  },
  fecha: {
    fontSize: 14,
    color: '#AAAAAA',  // gris claro
    marginTop: 5
  },
  promocionContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#1A1A1A',  // gris oscuro
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',  // borde dorado
    overflow: 'hidden'
  },
  promocionTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
    textAlign: 'center',
    paddingVertical: 10,
    backgroundColor: '#0A0A0A'
  },
  promocionImagen: {
    width: '100%',
    height: 180,
  },
  promocionInfo: {
    padding: 15,
    alignItems: 'center'  // centrar texto
  },
  promocionNombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 5
  },
  promocionDescripcion: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 8
  },
  promocionTexto: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center'
  },
  promocionBotones: {
    flexDirection: 'row',  // poner botones en horizontal
    justifyContent: 'space-between',  // uno a la izquierda, otro a la derecha
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#D4AF37'
  },
  botonPromo: {
    backgroundColor: '#D4AF37',  // fondo dorado
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20
  },
  botonPromoTexto: {
    color: '#0A0A0A',  // texto negro
    fontWeight: 'bold',
    fontSize: 12
  },
  promocionIndicador: {
    color: '#D4AF37',
    fontSize: 12
  },
  tipContainer: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',
    marginBottom: 20
  },
  tipTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 10
  },
  tipTexto: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 5
  }
});