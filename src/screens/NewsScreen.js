import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { getNews } from '../services/api';

export default function NewsScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async ()=>{
      try {
        const data = await getNews();
        setItems(Array.isArray(data) ? data : []);
      } catch(e) { console.error(e); }
      setLoading(false);
    })();
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={items}
        keyExtractor={(i,idx)=> i.id?.toString() || String(idx)}
        renderItem={({item}) => (
          <TouchableOpacity onPress={()=>{/* podrías navegar a detalle */}}>
            <Text style={{fontWeight:'700'}}>{item.title || item.titulo}</Text>
            <Text>{item.summary || item.resumen}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
