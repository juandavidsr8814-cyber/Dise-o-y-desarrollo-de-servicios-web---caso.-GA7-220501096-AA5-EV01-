
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`POST /api/auth/register - Registro de usuario`);
  console.log(`POST /api/auth/login - Inicio de sesión`);
  console.log(`GET  / - Información del servicio`);
});