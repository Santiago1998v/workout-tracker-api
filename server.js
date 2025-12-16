const app = require("./src/app");
const { initializeDatabase } = require("./src/config/database");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

// Crear carpeta data si no existe
const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log("📁 Carpeta data/ creada");
}

// Inicializar base de datos
console.log("🔄 Inicializando base de datos...");
initializeDatabase();

// Dar tiempo para que se inicialice la base de datos
setTimeout(() => {
  // Iniciar servidor
  app.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log("🚀 Task Tracker API con SQLite3");
    console.log("=".repeat(50));
    console.log(`🌐 Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`📦 Versión de API: ${process.env.API_VERSION || "v1"}`);
    console.log(`🔧 Entorno: ${process.env.NODE_ENV || "development"}`);
    console.log(`💾 Base de datos: SQLite3`);
    console.log(`📝 Endpoints disponibles:`);
    console.log(`   - GET    /api/v1/tasks`);
    console.log(`   - GET    /api/v1/tasks/stats`);
    console.log(`   - GET    /api/v1/tasks/:id`);
    console.log(`   - POST   /api/v1/tasks`);
    console.log(`   - PUT    /api/v1/tasks/:id`);
    console.log(`   - PATCH  /api/v1/tasks/:id`);
    console.log(`   - DELETE /api/v1/tasks/:id`);
    console.log("=".repeat(50));
  });
}, 500);
