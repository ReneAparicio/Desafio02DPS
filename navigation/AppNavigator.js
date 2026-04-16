// navigation/AppNavigator.js
// Configura toda la navegacion de la app

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';

// importar todas las pantallas
import loginScreen from '../screens/loginScreen';
import homeScreen from '../screens/homeScreen';
import listadoScreen from '../screens/listadoScreen';
import detalleScreen from '../screens/detalleScreen';
import perfilScreen from '../screens/perfilScreen';
import nuevaReservaScreen from '../screens/nuevaReservaScreen';
import Logo from '../components/logo';

// crear los navegadores
const Stack = createStackNavigator();  // para navegacion en pilas (una pantalla encima de otra)
const Tab = createBottomTabNavigator(); // para las pestañas de abajo

// componente que muestra el logo en el header de todas las pantallas
function HeaderLogo() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Logo tamaño={35} />
    </View>
  );
}

// componente con las 3 pestañas principales (Home, Reservas, Perfil)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0A0A0A' },  // fondo negro del header
        headerTitle: () => <HeaderLogo />,  // logo en el header
        tabBarStyle: { backgroundColor: '#0A0A0A', borderTopColor: '#D4AF37', borderTopWidth: 1 },  // barra negra con borde dorado
        tabBarActiveTintColor: '#D4AF37',  // color dorado para la pestaña activa
        tabBarInactiveTintColor: '#666666'  // gris para las pestañas inactivas
      }}
    >
      <Tab.Screen name="Home" component={homeScreen} />
      <Tab.Screen name="Reservas" component={listadoScreen} />
      <Tab.Screen name="Perfil" component={perfilScreen} />
    </Tab.Navigator>
  );
}

// navegador principal de la app
export default function AppNavigator() {
  return (
    // NavigationContainer es obligatorio para que funcione la navegacion
    <NavigationContainer>
      {/* Stack Navigator: las pantallas se apilan */}
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTitle: () => <HeaderLogo />,
          headerTintColor: '#D4AF37'
        }}
      >
        {/* pantalla de login, sin header */}
        <Stack.Screen name="Login" component={loginScreen} options={{ headerShown: false }} />
        
        {/* menu principal con las pestañas, sin header */}
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        
        {/* pantalla de detalle, se abre cuando tocan una reserva */}
        <Stack.Screen name="Detalle" component={detalleScreen} />
        
        {/* pantalla para crear nueva reserva */}
        <Stack.Screen name="NuevaReserva" component={nuevaReservaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}