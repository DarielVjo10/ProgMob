import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { getVideos } from '../services/api';
import { Video } from 'expo-av';

export default function VideosScreen() {
  const [videos, setVideos] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    (async ()=>{
      try {
        const data = await getVideos();
        setVideos(Array.isArray(data)? data: []);
      } catch(e) { console.error(e); }
      setLoading(false);
    })();
  },[]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{flex:1, padding:16}}>
      <FlatList
        data={videos}
        keyExtractor={(v,idx)=> v.id?.toString() || String(idx)}
        renderItem={({item})=>(
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: '700' }}>{item.title || item.titulo}</Text>
            <Video
              style={{ width: '100%', height: 200 }}
              source={{ uri: item.url || item.video_url }}
              useNativeControls
              resizeMode="contain"
            />
          </View>
        )}
      />
    </View>
  );
}
