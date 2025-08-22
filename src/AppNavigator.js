import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AboutScreen from './screens/AboutScreen';
import ServicesScreen from './screens/ServicesScreen';
import NewsScreen from './screens/NewsScreen';
import VideosScreen from './screens/VideosScreen';
import AreasScreen from './screens/AreasScreen';
import AreaDetailsScreen from './screens/AreaDetailsScreen';
import MapAreasScreen from './screens/MapAreasScreen';
import VolunteerScreen from './screens/VolunteerScreen';
import LoginScreen from './screens/LoginScreen';
import ReportFormScreen from './screens/ReportFormScreen';
import MyReportsScreen from './screens/MyReportsScreen';
import ReportDetailsScreen from './screens/ReportDetailsScreen';
import MapReportsScreen from './screens/MapReportsScreen';
import ChangePasswordScreen from './screens/ChangePasswordScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home" >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ title: 'Sobre Nosotros' }} />
      <Stack.Screen name="Services" component={ServicesScreen} options={{ title: 'Servicios' }} />
      <Stack.Screen name="News" component={NewsScreen} options={{ title: 'Noticias Ambientales' }} />
      <Stack.Screen name="Videos" component={VideosScreen} options={{ title: 'Videos Educativos' }} />
      <Stack.Screen name="Areas" component={AreasScreen} options={{ title: 'Áreas Protegidas' }} />
      <Stack.Screen name="AreaDetails" component={AreaDetailsScreen} options={{ title: 'Detalle Área' }} />
      <Stack.Screen name="MapAreas" component={MapAreasScreen} options={{ title: 'Mapa Áreas Protegidas' }} />
      <Stack.Screen name="Volunteer" component={VolunteerScreen} options={{ title: 'Voluntariado' }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Iniciar Sesión' }} />
      <Stack.Screen name="ReportForm" component={ReportFormScreen} options={{ title: 'Reportar Daño' }} />
      <Stack.Screen name="MyReports" component={MyReportsScreen} options={{ title: 'Mis Reportes' }} />
      <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} options={{ title: 'Detalle Reporte' }} />
      <Stack.Screen name="MapReports" component={MapReportsScreen} options={{ title: 'Mapa de Mis Reportes' }} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title: 'Cambiar Contraseña' }} />
    </Stack.Navigator>
  );
}
