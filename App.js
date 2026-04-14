// archivo principal de la aplicacion
// configura la navegacion stack + tabs

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';

// importar todas las pantallas
import loginScreen from './screens/loginScreen';
import homeScreen from './screens/homeScreen';
import listadoScreen from './screens/listadoScreen';
import detalleScreen from './screens/detalleScreen';
import perfilScreen from './screens/perfilScreen';
import nuevaReservaScreen from './screens/nuevaReservaScreen';
import Logo from './components/logo';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// componente para el header con logo
function HeaderLogo() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Logo tamaño={35} />
    </View>
  );
}

// componente con las pestañas
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0A0A0A' },
        headerTitle: () => <HeaderLogo />,
        tabBarStyle: { backgroundColor: '#0A0A0A', borderTopColor: '#D4AF37', borderTopWidth: 1 },
        tabBarActiveTintColor: '#D4AF37',
        tabBarInactiveTintColor: '#666666'
      }}
    >
      <Tab.Screen name="Home" component={homeScreen} />
      <Tab.Screen name="Reservas" component={listadoScreen} />
      <Tab.Screen name="Perfil" component={perfilScreen} />
    </Tab.Navigator>
  );
}

// funcion principal de la app
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTitle: () => <HeaderLogo />,
          headerTintColor: '#D4AF37'
        }}
      >
        <Stack.Screen name="Login" component={loginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detalle" component={detalleScreen} />
        <Stack.Screen name="NuevaReserva" component={nuevaReservaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}