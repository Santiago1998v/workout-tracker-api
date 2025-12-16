const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Ruta de la base de datos
const DB_PATH = path.join(__dirname, "../../data/tasks.db");

/**
 * Crea y retorna la conexión a la base de datos
 */
function getDatabase() {
  return new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
      console.error("❌ Error al conectar con la base de datos:", err.message);
      throw err;
    }
    console.log("✅ Conectado a la base de datos SQLite");
  });
}

/**
 * Inicializa la base de datos y crea las tablas si no existen
 */
function initializeDatabase() {
  const db = getDatabase();

  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'todo',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      CHECK (status IN ('todo', 'in-progress', 'done'))
    )
  `;

  db.run(createTableSQL, (err) => {
    if (err) {
      console.error("❌ Error al crear la tabla:", err.message);
    } else {
      console.log('✅ Tabla "tasks" verificada/creada correctamente');
    }
  });

  db.close((err) => {
    if (err) {
      console.error("❌ Error al cerrar la base de datos:", err.message);
    }
  });
}

module.exports = {
  getDatabase,
  initializeDatabase,
};
