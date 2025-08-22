import React, { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { getMyReports } from '../services/api';
import generateMapHtml from '../utils/mapHtml';

export default function MapReportsScreen() {
  const [html, setHtml] = useState(null);

  useEffect(()=>{
    (async ()=>{
      try {
        const data = await getMyReports();
        const points = (Array.isArray(data) ? data : []).map(r => ({
          nombre: r.titulo || r.title,
          lat: parseFloat(r.latitud || r.lat || 0),
          lng: parseFloat(r.longitud || r.lng || 0),
          descripcion: r.descripcion || r.description
        }));
        setHtml(generateMapHtml(points));
      } catch(e){ console.error(e); }
    })();
  },[]);

  if (!html) return <ActivityIndicator style={{ flex: 1 }} />;

  return <WebView originWhitelist={['*']} source={{ html }} style={{ flex: 1 }} />;
}
