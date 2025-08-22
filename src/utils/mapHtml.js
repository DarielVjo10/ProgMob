/**
 * Genera HTML con Leaflet para mostrar puntos.
 * areas: array de {nombre, lat, lng, id, descripcion}
 */
export default function generateMapHtml(areas = []) {
  const pointsJson = JSON.stringify(areas);
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta name="viewport" content="initial-scale=1.0, maximum-scale=1.0"/>
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
    <style>
      html, body, #map { height: 100%; margin:0; padding:0; }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    <script>
      const points = ${pointsJson};
      const map = L.map('map').setView([18.5, -69.9], 8);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      points.forEach(p => {
        if (!p.lat || !p.lng) return;
        const marker = L.marker([p.lat, p.lng]).addTo(map);
        marker.bindPopup('<b>' + (p.nombre || p.title || '') + '</b><br/>' + (p.descripcion || '') );
      });
    </script>
  </body>
  </html>
  `;
}
