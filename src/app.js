const express = require('express');
const cors = require('cors');  // 👈 AGREGAR ESTO
require('dotenv').config();
const app = express();

const usuariosRoutes = require('./routes/usuarios');
const errorHandler = require('./middlewares/errorHandler');

// 👇 AGREGAR CORS ANTES DE express.json()
app.use(cors({
  origin: [
      "http://localhost:5174",
      "http://localhost:3000",
      "https://inventario-frontend-dgmc-rah8zhkgr-ale-2906s-projects.vercel.app"
    ], // Puerto de Vite
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/usuarios', usuariosRoutes);

app.use(errorHandler);

module.exports = app;