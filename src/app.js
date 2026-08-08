const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();

connectDB();


app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    message: 'Servicio web de autenticación funcionando',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
    },
  });
});


app.use('/api/auth', authRoutes);

//ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message:'Ruta no encontrada',
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({
    success: false,
    message:'Error interno del servidor',
    error: err.message,
  });
});

module.exports = app;