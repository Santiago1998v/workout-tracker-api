/**
 * Middleware para manejar rutas no encontradas (404)
 */
function notFound(req, res, next) {
  res.status(404).json({
    error: "Recurso no encontrado",
    message: `La ruta ${req.originalUrl} no existe en este servidor`,
    method: req.method,
    path: req.path,
  });
}

/**
 * Middleware global para manejo de errores
 */
function errorHandler(err, req, res, next) {
  console.error("Error:", err);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: err.message || "Error interno del servidor",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
}

module.exports = {
  notFound,
  errorHandler,
};
