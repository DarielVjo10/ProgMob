import React from 'react';
import { View, Text, ScrollView, Image, Linking } from 'react-native';
import { Video } from 'expo-av';

export default function AboutScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>Ministerio de Medio Ambiente</Text>
      <Text style={{ marginTop: 8 }}>
        Aquí va la historia, misión y visión. (Sustituye con el contenido real).
      </Text>

      <Text style={{ marginTop: 12, fontWeight: '600' }}>Video</Text>
      <Video
        style={{ width: '100%', height: 200, marginTop: 8 }}
        source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }} // cambia por URL real
        useNativeControls
        resizeMode="contain"
      />

      <Text style={{ marginTop: 12, fontWeight: '600' }}>Contacto del equipo de desarrollo</Text>
      <View style={{ marginTop: 8 }}>
        <Image source={{ uri: 'https://via.placeholder.com/100' }} style={{ width: 100, height: 100 }} />
        <Text>Nombre: Tu Nombre</Text>
        <Text>Matrícula: 123456</Text>
        <Text onPress={() => Linking.openURL('tel:+18001234567')}>Teléfono: +1 800 123 4567</Text>
        <Text onPress={() => Linking.openURL('https://t.me/tuusuario')}>Telegram</Text>
      </View>
    </ScrollView>
  );
}
