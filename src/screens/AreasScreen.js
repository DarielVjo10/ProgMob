import React, { useEffect, useState } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import { getAreas } from '../services/api';

export default function AreasScreen({ navigation }) {
  const [areas, setAreas] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const data = await getAreas();
        setAreas(Array.isArray(data) ? data : (data.data || []));
      } catch (e) { console.error(e); }
    })();
  }, []);

  const filtered = areas.filter(a => {
    const name = (a.nombre || a.title || '').toLowerCase();
    return name.includes(q.toLowerCase());
  });

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput placeholder="Buscar área protegida" value={q} onChangeText={setQ} style={{ borderWidth: 1, padding: 8, marginBottom: 12 }} />
      <FlatList
        data={filtered}
        keyExtractor={(i, idx) => i.id?.toString() || String(idx)}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('AreaDetails', { id: item.id })}>
            <Text style={{ fontWeight: '700' }}>{item.nombre || item.title}</Text>
            <Text>{item.descripcion_corta || item.resumen}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
