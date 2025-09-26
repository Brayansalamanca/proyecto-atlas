const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))
  .catch(error => console.log('❌ Error:', error.message));

const mascotaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especie: { type: String, required: true },
  raza: String,
  edad: Number,
  peso: Number,
  color: String,
  sexo: { type: String, enum: ['Macho', 'Hembra'] },
  esterilizado: Boolean,
  fechaNacimiento: Date,
  nombreDueno: { type: String, required: true },
  telefono: String,
  direccion: String,
  fechaRegistro: { type: Date, default: Date.now }
});

const Mascota = mongoose.model('Mascota', mascotaSchema);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/mascotas', async (req, res) => {
  try {
    const mascota = new Mascota(req.body);
    await mascota.save();
    res.json({ success: true, mascota: mascota });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

app.get('/api/mascotas', async (req, res) => {
  try {
    const mascotas = await Mascota.find().sort({ fechaRegistro: -1 });
    res.json({ success: true, mascotas: mascotas });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor: http://localhost:${PORT}`);
});