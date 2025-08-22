// MyReportsScreen.js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { getMyReports } from '../services/api';

export default function MyReportsScreen({ navigation }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    (async ()=>{
      try {
        const data = await getMyReports();
        setReports(Array.isArray(data) ? data : []);
      } catch(e){ console.error(e); }
      setLoading(false);
    })();
  },[]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={reports}
        keyExtractor={(r,idx) => r.id?.toString() || String(idx)}
        renderItem={({item})=>(
          <TouchableOpacity onPress={()=> navigation.navigate('ReportDetails', { report: item })}>
            <Text style={{ fontWeight: '700' }}>{item.titulo || item.title}</Text>
            <Text>{item.fecha || item.created_at}</Text>
            <Text>{item.estado || item.status}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
