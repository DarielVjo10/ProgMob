// ReportDetailsScreen.js
import React from 'react';
import { View, Text, Image } from 'react-native';

export default function ReportDetailsScreen({ route }) {
  const { report } = route.params || {};
  if (!report) return <View><Text>No hay detalle</Text></View>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontWeight: '700', fontSize: 18 }}>{report.titulo || report.title}</Text>
      <Text>{report.fecha || report.created_at}</Text>
      <Text>{report.descripcion || report.description}</Text>
      {report.foto && <Image source={{ uri: report.foto }} style={{ width:'100%', height:200, marginTop:8 }} />}
      <Text style={{ marginTop:8 }}>Estado: {report.estado || report.status}</Text>
      <Text>Comentario Ministerio: {report.comentario_ministerio || report.comment || '—'}</Text>
    </View>
  );
}
