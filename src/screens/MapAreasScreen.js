import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { getAreas } from '../services/api';
import generateMapHtml from '../utils/mapHtml';

export default function MapAreasScreen() {
  const [html, setHtml] = useState(null);

  useEffect(()=>{
    (async ()=>{
      try {
        const data = await getAreas();
        // Mapear a {nombre, lat, lng, descripcion}
        const points = (Array.isArray(data) ? data : []).map(a => ({
          nombre: a.nombre || a.title,
          lat: parseFloat(a.latitud || a.lat || (a.location && a.location.lat) || 0),
          lng: parseFloat(a.longitud || a.lng || (a.location && a.location.lng) || 0),
          descripcion: a.descripcion || a.info || ''
        }));
        setHtml(generateMapHtml(points));
      } catch(e){ console.error(e); }
    })();
  },[]);

  if (!html) return <ActivityIndicator style={{ flex: 1 }} />;

  return <WebView originWhitelist={['*']} source={{ html }} style={{ flex: 1 }} />;
}
