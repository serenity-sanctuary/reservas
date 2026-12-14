const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Datos iniciales en memoria (reemplazables por consulta SQL en producción)
let state = {
  treatments: [
    { id: 1, categoria: 'HIDROTERAPIA', nombre: 'Circuito Termal Verde', duracion: '90 min', precio: '$18.500', imagen: 'img/spa-hidro.jpg' },
    { id: 2, categoria: 'MASAJES', nombre: 'Masaje Botánico Relax', duracion: '60 min', precio: '$15.000', imagen: 'img/spa-masajes.jpg' },
    { id: 3, categoria: 'TERAPIAS FACIALES', nombre: 'Ritual Herbal Luminoso', duracion: '75 min', precio: '$16.800', imagen: 'img/spa-facial.jpg' },
    { id: 4, categoria: 'EXPERIENCIA COMPLETA', nombre: 'Día Serenity Integral', duracion: '150 min', precio: '$29.000', imagen: 'img/spa-integral.jpg' }
  ],
  bookings: [],
  careLogs: [
    { id: 1, nino: 'Mateo (4 años)', etapa: 'Juego y Descanso', nota: 'Armó bloques de madera y descansó 20 min en sala verde.' }
  ],
  finance: [
    { id: 1, concepto: 'Alquiler y limpieza sector común', tipo: 'Gasto Compartido', monto: 120000, spaPct: 50, guarderiaPct: 50 }
  ]
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', ecosistema: 'Serenity Sanctuary' });
});

app.get('/api/treatments', (req, res) => res.json(state.treatments));
app.get('/api/bookings', (req, res) => res.json(state.bookings));

app.post('/api/bookings', (req, res) => {
  const { adulto, nino, tratamiento } = req.body;
  if (!adulto || !nino || !tratamiento) {
    return res.status(400).json({ error: 'Faltan datos obligatorios de la reserva' });
  }
  const nueva = { id: Date.now(), adulto, nino, tratamiento, estado: 'Sincronizada con Guardería' };
  state.bookings.push(nueva);
  res.status(201).json(nueva);
});

app.get('/api/care-logs', (req, res) => res.json(state.careLogs));
app.post('/api/care-logs', (req, res) => {
  const { nino, etapa, nota } = req.body;
  const registro = { id: Date.now(), nino, etapa, nota };
  state.careLogs.unshift(registro);
  res.status(201).json(registro);
});

app.get('/api/finance', (req, res) => {
  const total = state.finance.reduce((acc, item) => acc + Number(item.monto), 0);
  res.json({ items: state.finance, total });
});

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});