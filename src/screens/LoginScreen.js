import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { login } from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const entrar = async () => {
    try {
      const res = await login(email, password);
      Alert.alert('Éxito', 'Sesión iniciada');
      navigation.navigate('Home');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Credenciales inválidas');
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Correo" value={email} onChangeText={setEmail} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Contraseña" value={password} onChangeText={setPassword} style={{ borderWidth:1, padding:8, marginBottom:8 }} secureTextEntry />
      <Button title="Iniciar sesión" onPress={entrar} />
      <View style={{ height: 8 }} />
      <Button title="Recuperar contraseña" onPress={()=> Alert.alert('Recuperar', 'Funcionalidad de recuperar contraseña (implemente según API).')} />
    </View>
  );
}
