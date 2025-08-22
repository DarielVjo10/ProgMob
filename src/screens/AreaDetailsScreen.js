import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Image } from 'react-native';
import { getAreaDetails } from '../services/api';

export default function AreaDetailsScreen({ route }) {
  const { id } = route.params || {};
  const [area, setArea] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getAreaDetails(id);
        setArea(data);
      } catch (e) { console.error(e); }
    })();
  }, [id]);

  if (!area) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontWeight: '700', fontSize: 18 }}>{area.nombre || area.title}</Text>
      {area.imagen && <Image source={{ uri: area.imagen }} style={{ width: '100%', height: 200, marginTop: 8 }} />}
      <Text style={{ marginTop: 8 }}>{area.descripcion || area.info}</Text>
    </View>
  );
}
