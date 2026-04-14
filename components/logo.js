import React from 'react';
import { Image, StyleSheet } from 'react-native';

// importar la imagen local
const LOGO = require('../assets/logo.png');

export default function Logo({ tamaño = 60 }) {
  return (
    <Image 
      source={LOGO}
      style={[styles.logo, { width: tamaño, height: tamaño }]}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    marginBottom: 5
  }
});