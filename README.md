# Task Tracker API v1

API REST para rastrear y administrar tareas.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Endpoints](#endpoints)
- [Códigos de Estado HTTP](#códigos-de-estado-http)
- [Ejemplos de Request/Response](#ejemplos-de-requestresponse)
- [Variables de Entorno](#variables-de-entorno)
- [Control de Versiones](#control-de-versiones)

## 🚀 Características

- ✅ CRUD completo de tareas
- ✅ Versionado de API (`/api/v1`)
- ✅ Validación de datos de entrada
- ✅ Manejo apropiado de códigos de estado HTTP
- ✅ Filtrado de tareas por estado
- ✅ Arquitectura modular (MVC)
- ✅ Manejo centralizado de errores
- ✅ Persistencia en SQLite3
- ✅ Variables de entorno con dotenv
- ✅ Endpoint de estadísticas

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **SQLite3** - Base de datos relacional
- **dotenv** - Manejo de variables de entorno

## 📦 Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/Santiago1998v/workout-tracker-api.git
cd workout-tracker-api

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env (copiar de .env.example)
PORT=3000
NODE_ENV=development
API_VERSION=v1

# 4. Iniciar servidor en modo desarrollo
npm run dev

# O iniciar en modo producción
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
workout-tracker-api/
│
├── src/
│   ├── config/
│   │   └── database.js            # Configuración SQLite
│   ├── models/
│   │   └── taskModel.js           # Modelo de datos
│   ├── controllers/
│   │   └── taskController.js      # Lógica de negocio
│   ├── routes/
│   │   └── taskRoutes.js          # Definición de rutas
│   ├── middlewares/
│   │   └── errorHandler.js        # Manejo de errores
│   └── app.js                     # Configuración de Express
│
├── data/
│   └── tasks.db                   # Base de datos SQLite
│
├── .env                           # Variables de entorno
├── .gitignore                     # Archivos ignorados por Git
├── server.js                      # Punto de entrada
├── package.json                   # Dependencias y scripts
└── README.md                      # Documentación
```

## 🌐 Endpoints

### Base URL

```
http://localhost:3000/api/v1
```

### Resumen de Recursos

| Método | Endpoint                 | Descripción                        |
| ------ | ------------------------ | ---------------------------------- |
| GET    | `/tasks`                 | Obtener todas las tareas           |
| GET    | `/tasks/stats`           | Obtener estadísticas de tareas     |
| GET    | `/tasks?status={status}` | Filtrar tareas por estado          |
| GET    | `/tasks/:id`             | Obtener una tarea específica       |
| POST   | `/tasks`                 | Crear una nueva tarea              |
| PUT    | `/tasks/:id`             | Actualizar completamente una tarea |
| PATCH  | `/tasks/:id`             | Actualizar parcialmente una tarea  |
| DELETE | `/tasks/:id`             | Eliminar una tarea                 |

---

### 1. Obtener todas las tareas

**Request:**

```http
GET /api/v1/tasks
```

**Query Parameters (Opcionales):**

- `status`: Filtrar por estado (`todo`, `in-progress`, `done`)

**Response (200 OK):**

```json
[
  {
    "id": 1,
    "description": "Completar proyecto de API",
    "status": "in-progress",
    "createdAt": "2024-12-15T10:00:00.000Z",
    "updatedAt": "2024-12-15T14:30:00.000Z"
  },
  {
    "id": 2,
    "description": "Estudiar Node.js",
    "status": "done",
    "createdAt": "2024-12-14T09:00:00.000Z",
    "updatedAt": "2024-12-15T10:00:00.000Z"
  }
]
```

---

### 2. Filtrar tareas por estado

**Request:**

```http
GET /api/v1/tasks?status=done
```

**Response (200 OK):**

```json
[
  {
    "id": 2,
    "description": "Estudiar Node.js",
    "status": "done",
    "createdAt": "2024-12-14T09:00:00.000Z",
    "updatedAt": "2024-12-15T10:00:00.000Z"
  }
]
```

**Errores:**

```json
// 400 Bad Request - Estado inválido
{
  "error": "Estado inválido",
  "message": "Los estados válidos son: todo, in-progress, done"
}
```

---

### 3. Obtener una tarea específica

**Request:**

```http
GET /api/v1/tasks/1
```

**Response (200 OK):**

```json
{
  "id": 1,
  "description": "Completar proyecto de API",
  "status": "in-progress",
  "createdAt": "2024-12-15T10:00:00.000Z",
  "updatedAt": "2024-12-15T14:30:00.000Z"
}
```

**Errores:**

```json
// 404 Not Found
{
  "error": "Tarea no encontrada",
  "message": "No existe una tarea con el ID 1"
}

// 400 Bad Request
{
  "error": "ID inválido",
  "message": "El ID debe ser un número"
}
```

---

### 4. Crear una nueva tarea

**Request:**

```http
POST /api/v1/tasks
Content-Type: application/json

{
  "description": "Implementar autenticación JWT"
}
```

**Response (201 Created):**

```json
{
  "id": 3,
  "description": "Implementar autenticación JWT",
  "status": "todo",
  "createdAt": "2024-12-15T15:00:00.000Z",
  "updatedAt": "2024-12-15T15:00:00.000Z"
}
```

**Errores:**

```json
// 400 Bad Request
{
  "error": "Datos inválidos",
  "message": "La descripción es requerida y no puede estar vacía"
}
```

---

### 5. Actualizar completamente una tarea (PUT)

**Request:**

```http
PUT /api/v1/tasks/1
Content-Type: application/json

{
  "description": "Completar y documentar proyecto de API",
  "status": "done"
}
```

**Response (200 OK):**

```json
{
  "id": 1,
  "description": "Completar y documentar proyecto de API",
  "status": "done",
  "createdAt": "2024-12-15T10:00:00.000Z",
  "updatedAt": "2024-12-15T16:00:00.000Z"
}
```

**Notas:**

- Puedes enviar solo `description`, solo `status`, o ambos
- Los campos no enviados permanecen sin cambios

**Errores:**

```json
// 404 Not Found
{
  "error": "Tarea no encontrada",
  "message": "No existe una tarea con el ID 1"
}

// 400 Bad Request
{
  "error": "Estado inválido",
  "message": "Los estados válidos son: todo, in-progress, done"
}
```

---

### 6. Actualizar parcialmente una tarea (PATCH)

**Request:**

```http
PATCH /api/v1/tasks/1
Content-Type: application/json

{
  "status": "in-progress"
}
```

**Response (200 OK):**

```json
{
  "id": 1,
  "description": "Completar proyecto de API",
  "status": "in-progress",
  "createdAt": "2024-12-15T10:00:00.000Z",
  "updatedAt": "2024-12-15T16:30:00.000Z"
}
```

**Notas:**

- Este endpoint solo actualiza el estado de la tarea
- Para actualizar descripción y estado, usar PUT

---

### 7. Eliminar una tarea

**Request:**

```http
DELETE /api/v1/tasks/1
```

**Response (204 No Content):**

```
(Sin contenido en el body)
```

**Errores:**

```json
// 404 Not Found
{
  "error": "Tarea no encontrada",
  "message": "No existe una tarea con el ID 1"
}
```

---

### 8. Obtener estadísticas de tareas

**Request:**

```http
GET /api/v1/tasks/stats
```

**Response (200 OK):**

```json
{
  "todo": 5,
  "in-progress": 3,
  "done": 12,
  "total": 20
}
```

**Descripción:**
Este endpoint retorna un resumen del número de tareas en cada estado y el total.

---

## 📊 Códigos de Estado HTTP

| Código | Significado           | Cuándo se usa                           |
| ------ | --------------------- | --------------------------------------- |
| 200    | OK                    | Operación exitosa (GET, PUT, PATCH)     |
| 201    | Created               | Recurso creado exitosamente (POST)      |
| 204    | No Content            | Recurso eliminado exitosamente (DELETE) |
| 400    | Bad Request           | Datos de entrada inválidos o faltantes  |
| 404    | Not Found             | Recurso no encontrado                   |
| 500    | Internal Server Error | Error interno del servidor              |

---

## 📝 Ejemplos de Request/Response

### Ejemplo Completo: Flujo de Trabajo

```bash
# 1. Crear una tarea
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"description": "Estudiar Express.js"}'

# Response 201:
# {
#   "id": 1,
#   "description": "Estudiar Express.js",
#   "status": "todo",
#   "createdAt": "2024-12-15T10:00:00.000Z",
#   "updatedAt": "2024-12-15T10:00:00.000Z"
# }

# 2. Marcar como en progreso
curl -X PATCH http://localhost:3000/api/v1/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress"}'

# Response 200:
# {
#   "id": 1,
#   "description": "Estudiar Express.js",
#   "status": "in-progress",
#   ...
# }

# 3. Listar tareas en progreso
curl http://localhost:3000/api/v1/tasks?status=in-progress

# 4. Actualizar descripción y marcar como completada
curl -X PUT http://localhost:3000/api/v1/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"description": "Estudiar Express.js a fondo", "status": "done"}'

# 5. Eliminar tarea
curl -X DELETE http://localhost:3000/api/v1/tasks/1

# Response 204: (Sin contenido)
```

---

## 🔐 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Puerto del servidor
PORT=3000

# Entorno de ejecución
NODE_ENV=development

# Versión de la API
API_VERSION=v1
```

---

## 🔄 Control de Versiones (Git)

### Estrategia de Branches

```
main (protegida)
  └── develop
       ├── feature/tasks-get
       ├── feature/tasks-post
       ├── feature/tasks-put-patch
       └── feature/tasks-delete
```

### Commits Sugeridos por Feature

**Branch: feature/tasks-get**

```bash
git commit -m "feat: scaffold de router y endpoints básicos"
git commit -m "feat: implementación GET /tasks y GET /tasks/:id"
git commit -m "feat: agregar filtrado por query params (status)"
git commit -m "docs: documentar endpoints GET"
```

**Branch: feature/tasks-post**

```bash
git commit -m "feat: implementar POST /tasks"
git commit -m "feat: validación de datos en POST"
git commit -m "feat: manejo de errores 400 y 500"
git commit -m "docs: documentar endpoint POST"
```

**Branch: feature/tasks-put-patch**

```bash
git commit -m "feat: implementar PUT /tasks/:id"
git commit -m "feat: implementar PATCH /tasks/:id"
git commit -m "feat: validaciones completas para PUT y PATCH"
git commit -m "docs: documentar endpoints PUT y PATCH"
```

**Branch: feature/tasks-delete**

```bash
git commit -m "feat: implementar DELETE /tasks/:id"
git commit -m "feat: usar código 204 No Content"
git commit -m "feat: manejo de error 404 en DELETE"
git commit -m "docs: documentar endpoint DELETE"
```

**Branch: develop (integración)**

```bash
git commit -m "refactor: reorganizar estructura de carpetas MVC"
git commit -m "feat: agregar middleware de manejo de errores"
git commit -m "feat: implementar versionado de API (/api/v1)"
git commit -m "docs: actualizar README con documentación completa"
```

---

## 🧪 Pruebas con Postman

### Colección Sugerida

1. **Crear carpeta**: "Task Tracker API v1"
2. **Variable de entorno**: `baseUrl = http://localhost:3000/api/v1`
3. **Requests**:
   - GET All Tasks
   - GET Task by ID
   - GET Tasks by Status (done/in-progress/todo)
   - POST Create Task
   - PUT Update Task
   - PATCH Update Status
   - DELETE Task

---

## 👨‍💻 Autor

Santiago Varela Peña  
Proyecto académico - SENA  
Ficha: 3223873
