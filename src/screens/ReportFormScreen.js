import React, { useState } from 'react';
import { View, TextInput, Button, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { postReport } from '../services/api';
import * as FileSystem from 'expo-file-system';

export default function ReportFormScreen() {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [coords, setCoords] = useState(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permiso denegado'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ base64: false, quality: 0.7 });
    if (!result.cancelled) {
      setImageUri(result.uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permiso denegado'); return; }
    const result = await ImagePicker.launchCameraAsync({ base64: false, quality: 0.7 });
    if (!result.cancelled) setImageUri(result.uri);
  };

  const fetchLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permiso denegado'); return; }
    const loc = await Location.getCurrentPositionAsync({});
    setCoords({ lat: loc.coords.latitude, lng: loc.coords.longitude });
    Alert.alert('Ubicación tomada', `${loc.coords.latitude}, ${loc.coords.longitude}`);
  };

  const enviar = async () => {
    try {
      let base64Image = null;
      if (imageUri) {
        base64Image = await FileSystem.readAsStringAsync(imageUri, { encoding: 'base64' });
      }
      const payload = {
        titulo,
        descripcion,
        foto_base64: base64Image, // si null, la API decidirá
        latitud: coords?.lat || 0,
        longitud: coords?.lng || 0
      };
      const res = await postReport(payload);
      Alert.alert('Éxito', 'Reporte enviado');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'No se pudo enviar el reporte');
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput placeholder="Título" value={titulo} onChangeText={setTitulo} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Descripción" value={descripcion} onChangeText={setDescripcion} style={{ borderWidth:1, padding:8, marginBottom:8, minHeight:80 }} multiline />
      <Button title="Seleccionar foto" onPress={pickImage} />
      <View style={{ height: 8 }} />
      <Button title="Tomar foto" onPress={takePhoto} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width: '100%', height: 200, marginTop: 8 }} />}
      <View style={{ height: 8 }} />
      <Button title="Usar mi ubicación actual" onPress={fetchLocation} />
      <View style={{ height: 8 }} />
      <Button title="Enviar reporte" onPress={enviar} />
    </View>
  );
}
