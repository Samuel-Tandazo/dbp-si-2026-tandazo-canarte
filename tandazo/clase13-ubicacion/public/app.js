const UTM = [-1.0447, -80.4559]; // Campus UTM (aprox.)
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');
const botonGuardar = document.getElementById('guardar');
let ultimaUbicacion = null;

// 1. Mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);
const grupoLugares = L.layerGroup().addTo(mapa);
const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
L.tileLayer(capa, {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(mapa);

L.marker(UTM).addTo(mapa).bindPopup('UTM');

// 2. Ubicación del usuario
boton.addEventListener('click', () => {
  if (!('geolocation' in navigator)) {
    info.textContent = 'Geolocalización no disponible.';
    return;
  }

  info.textContent = 'Obteniendo ubicación...';
  const opciones = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0
  };

  navigator.geolocation.watchPosition(
    mostrarPosicion,
    mostrarError,
    opciones
  );
});

function mostrarPosicion(pos) {
  const { latitude, longitude, accuracy } = pos.coords;
  const yo = [latitude, longitude];
  ultimaUbicacion = { lat: latitude, lng: longitude };
  botonGuardar.disabled = false;

  L.marker(yo).addTo(mapa)
    .bindPopup('Usted está aquí').openPopup();

  L.circle(yo, { radius: accuracy }).addTo(mapa);
  mapa.setView(yo, 16);

  const km = (mapa.distance(yo, UTM) / 1000).toFixed(2);
  info.textContent = `Precisión: ${Math.round(accuracy)} m. Distancia a la UTM: ${km} km`;
}

function mostrarError(err) {
  const mensajes = {
    1: 'Permiso denegado por el usuario.',
    2: 'Ubicación no disponible.',
    3: 'Se agotó el tiempo de espera.'
  };
  info.textContent = mensajes[err.code] || 'Ocurrió un error al obtener la ubicación.';
}

// 3. Estado de la conexión
function actualizarConexion() {
  const enLinea = navigator.onLine;
  estado.textContent = enLinea ? 'En línea' : 'Sin conexión';
  estado.className = enLinea ? 'online' : 'offline';
}

window.addEventListener('online', actualizarConexion);
window.addEventListener('offline', actualizarConexion);
actualizarConexion();
// 4. Guardar lugar
botonGuardar.addEventListener('click', async () => {
  if (!ultimaUbicacion) {
    info.textContent = 'Activa tu ubicación antes de intentar guardar.';
    return;
  }

  try {
    const res = await fetch('/lugares', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(ultimaUbicacion)
    });

    const lugar = await res.json();
    info.textContent = `Coordenada registrada con el ID #${lugar.id}.`;
    cargarLugares();
  } catch (err) {
    info.textContent = 'Falló la conexión con el servidor al guardar.';
    console.error(err);
  }
});
// 5. Cargar lugares guardados
async function cargarLugares() {
  try {
    const res = await fetch('/lugares');
    const lugares = await res.json();

    grupoLugares.clearLayers();

    lugares.forEach((lugar) => {
      const punto = [lugar.lat, lugar.lng];
      L.marker(punto)
        .bindPopup(`Punto guardado #${lugar.id}`)
        .addTo(grupoLugares);
    });
  } catch (err) {
    console.error('No se pudieron recuperar los puntos:', err);
  }
}

cargarLugares();