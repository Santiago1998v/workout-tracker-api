require("dotenv").config();
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middlewares/errorHandler.js");

const app = express();

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging de requests en desarrollo
if (process.env.NODE_ENV === "development") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// Ruta raíz - Información de la API
app.get("/", (req, res) => {
  res.json({
    message: "Task Tracker API",
    version: process.env.API_VERSION || "v1",
    endpoints: {
      tasks: `/api/${process.env.API_VERSION || "v1"}/tasks`,
    },
    documentation: "Ver README.md para más información",
  });
});

// Rutas de la API con versionado
app.use(`/api/${process.env.API_VERSION || "v1"}/tasks`, taskRoutes);

// Middleware para rutas no encontradas (404)
app.use(notFound);

// Middleware global de manejo de errores
app.use(errorHandler);

module.exports = app;
