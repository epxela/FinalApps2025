# Universidad Davinci de Guatemala
## Ingenieria en sistemas
### Desarrollo de aplicaciones moviles

### Francisco Javier Rojas Santos  
#### Carnet: 202302368  

## Ionic Login App

Aplicación móvil de autenticación desarrollada con **Ionic** y **Angular**, con un backend simple en **Express.js**.

## Descripción

Este proyecto implementa un sistema de login básico con las siguientes características:

- Formulario de login con validaciones
- Protección de rutas con guards
- Gestión de sesión mediante localStorage
- Backend API REST para autenticación

## Estructura del Proyecto

```
├── backend-login/         
│   ├── server.js           
│   └── package.json       
│
└── src/                   
    └── app/
        ├── guards/         
        ├── pages/
        │   ├── login/      
        │   ├── home/      
        │   └── perfil/     
        ├── services/       
        └── app.routes.ts   
```

## Instalación

### Requisitos Previos

- Node.js (v18 o superior)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

### Backend

```bash
cd backend-login
npm install
npm start
```

El servidor se ejecutará en `http://localhost:3000`

### Frontend

```bash
# En la raíz del proyecto
npm install
ionic serve
```

La aplicación se abrirá en `http://localhost:8100`

## Credenciales de Prueba

| Campo    | Valor                |
|----------|----------------------|
| Email    | francisco@rojas.com  |
| Password | test123              |

## API Endpoints

### POST `/auth/login`

Autentica un usuario.

**Request Body:**
```json
{
  "email": "francisco@rojas.com",
  "password": "test123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "token": "ABC123TOKEN",
  "user": {
    "email": "francisco@rojas.com"
  }
}
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Credenciales incorrectas"
}
```

## Tecnologías Utilizadas

### Frontend
- Ionic 8
- Angular 20
- TypeScript
- Reactive Forms

### Backend
- Node.js
- Express 5
- CORS

## Funcionalidades

- **Login**: Formulario con validación de email y contraseña
- **Rutas protegidas**: Home y Perfil requieren autenticación
- **Guard de autenticación**: Redirige a login si no hay sesión activa
- **Logout**: Cierra la sesión y limpia el token

