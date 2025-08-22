import React from 'react';
import { View, Text, ScrollView, Image, Dimensions, StyleSheet } from 'react-native';
import { Button } from 'react-native';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', title: 'Protejamos nuestros bosques', image: require('../assets/slide1.jpeg') },
  { id: '2', title: 'Reciclaje y conciencia', image: require('../assets/slide2.jpeg') },
  { id: '3', title: 'Cuidemos la biodiversidad', image: require('../assets/slide3.jpeg') },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1 }}>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {slides.map(s => (
          <View key={s.id} style={styles.slide}>
            <Image source={s.image} style={styles.image} resizeMode="cover" />
            <View style={styles.textBox}>
              <Text style={styles.title}>{s.title}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={{ padding: 16 }}>
        <Button title="Sobre Nosotros" onPress={() => navigation.navigate('About')} />
        <View style={{ height: 8 }} />
        <Button title="Servicios" onPress={() => navigation.navigate('Services')} />
        <View style={{ height: 8 }} />
        <Button title="Noticias" onPress={() => navigation.navigate('News')} />
        <View style={{ height: 8 }} />
        <Button title="Áreas Protegidas" onPress={() => navigation.navigate('Areas')} />
        <View style={{ height: 8 }} />
        <Button title="Mapa de Áreas" onPress={() => navigation.navigate('MapAreas')} />
        <View style={{ height: 8 }} />
        <Button title="Voluntariado" onPress={() => navigation.navigate('Volunteer')} />
        <View style={{ height: 8 }} />
        <Button title="Iniciar Sesión" onPress={() => navigation.navigate('Login')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  slide: {
    width,
    height: 240,
    position: 'relative'
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textBox: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 8,
    borderRadius: 6
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  }
});
