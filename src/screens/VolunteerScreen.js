import React, { useState } from 'react';
import { View, TextInput, Button, Alert, ScrollView } from 'react-native';
import { postVolunteer } from '../services/api';

export default function VolunteerScreen() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telefono, setTelefono] = useState('');

  const enviar = async () => {
    if (!cedula || !nombre || !email || !password) {
      Alert.alert('Error', 'Completa los campos obligatorios');
      return;
    }
    try {
      const payload = { cedula, nombre, email, password, telefono };
      const res = await postVolunteer(payload);
      Alert.alert('Éxito', 'Solicitud enviada');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'No se pudo enviar la solicitud');
    }
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      <TextInput placeholder="Cédula" value={cedula} onChangeText={setCedula} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Nombre y Apellido" value={nombre} onChangeText={setNombre} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Correo electrónico" value={email} onChangeText={setEmail} style={{ borderWidth:1, padding:8, marginBottom:8 }} keyboardType="email-address" />
      <TextInput placeholder="Contraseña" value={password} onChangeText={setPassword} style={{ borderWidth:1, padding:8, marginBottom:8 }} secureTextEntry />
      <TextInput placeholder="Teléfono" value={telefono} onChangeText={setTelefono} style={{ borderWidth:1, padding:8, marginBottom:8 }} keyboardType="phone-pad" />
      <Button title="Enviar solicitud" onPress={enviar} />
    </ScrollView>
  );
}
