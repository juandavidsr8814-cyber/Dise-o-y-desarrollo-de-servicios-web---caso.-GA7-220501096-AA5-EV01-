# Servicio Web de Autenticación

Proyecto de registro e inicio de sesión de usuarios hecho con Node.js, Express y MongoDB.

## Requisitos

- Node.js v14 o superior
- MongoDB (yo usé un cluster gratuito en MongoDB Atlas)
- npm

## Cómo correrlo

1. Clonar el repo y entrar a la carpeta:
```bash
git clone <url-del-repositorio>
cd NOMBRE_APELLIDO_AA5_EV01
```

2. Instalar dependencias:
```bash
npm install
```

3. Crear un archivo `.env` en la raíz con estas variables:
```
PORT=3000
MONGODB_URI=mongodb+srv://<usuario>:<password>@<tu-cluster>.mongodb.net/servicio_auth
```

Si no tienes cluster todavía, puedes crear uno gratis (tier M0) en cloud.mongodb.com.

4. Levantar el servidor:
```bash
npm run dev
```

Queda corriendo en `http://localhost:3000`.

## Endpoints

| Método | Ruta                | Descripción           |
|--------|---------------------|------------------------|
| POST   | /api/auth/register  | Registro de usuario   |
| POST   | /api/auth/login     | Inicio de sesión      |
| GET    | /                   | Info del servicio     |

## Probar los endpoints

Con el servidor corriendo, en otra terminal:

```bash
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{"username":"prueba1","password":"123456"}'
```

```bash
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"username":"prueba1","password":"123456"}'
```

Nota: en Windows con PowerShell el `curl` normal (que en realidad es un alias de `Invoke-WebRequest`) me daba error con las comillas del JSON. Si les pasa lo mismo, usen `Invoke-RestMethod` en su lugar:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -ContentType "application/json" -Body '{"username":"prueba1","password":"123456"}'
```
