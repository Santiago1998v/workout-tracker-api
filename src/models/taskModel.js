const { getDatabase } = require("../config/database");

/**
 * Obtiene todas las tareas de la base de datos
 * @param {string} status - Filtro opcional por estado
 * @returns {Promise<Array>}
 */
function getAllTasks(status = null) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();

    let query = "SELECT * FROM tasks";
    let params = [];

    if (status) {
      query += " WHERE status = ?";
      params.push(status);
    }

    query += " ORDER BY id DESC";

    db.all(query, params, (err, rows) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

/**
 * Obtiene una tarea por su ID
 * @param {number} id - ID de la tarea
 * @returns {Promise<Object|null>}
 */
function getTaskById(id) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();

    db.get("SELECT * FROM tasks WHERE id = ?", [id], (err, row) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve(row || null);
      }
    });
  });
}

/**
 * Crea una nueva tarea
 * @param {Object} taskData - Datos de la tarea
 * @returns {Promise<Object>}
 */
function createTask(taskData) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();
    const { description, status, createdAt, updatedAt } = taskData;

    const query = `
      INSERT INTO tasks (description, status, createdAt, updatedAt)
      VALUES (?, ?, ?, ?)
    `;

    db.run(query, [description, status, createdAt, updatedAt], function (err) {
      if (err) {
        db.close();
        reject(err);
      } else {
        // this.lastID contiene el ID de la fila insertada
        const newTaskId = this.lastID;

        // Obtener la tarea recién creada
        db.get("SELECT * FROM tasks WHERE id = ?", [newTaskId], (err, row) => {
          db.close();
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        });
      }
    });
  });
}

/**
 * Actualiza una tarea existente
 * @param {number} id - ID de la tarea
 * @param {Object} updates - Campos a actualizar
 * @returns {Promise<Object|null>}
 */
function updateTask(id, updates) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();

    // Construir la query dinámicamente según los campos a actualizar
    const fields = [];
    const values = [];

    if (updates.description !== undefined) {
      fields.push("description = ?");
      values.push(updates.description);
    }

    if (updates.status !== undefined) {
      fields.push("status = ?");
      values.push(updates.status);
    }

    // Siempre actualizar updatedAt
    fields.push("updatedAt = ?");
    values.push(updates.updatedAt);

    // Agregar el ID al final de los valores
    values.push(id);

    const query = `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`;

    db.run(query, values, function (err) {
      if (err) {
        db.close();
        reject(err);
      } else {
        if (this.changes === 0) {
          // No se actualizó ninguna fila (tarea no encontrada)
          db.close();
          resolve(null);
        } else {
          // Obtener la tarea actualizada
          db.get("SELECT * FROM tasks WHERE id = ?", [id], (err, row) => {
            db.close();
            if (err) {
              reject(err);
            } else {
              resolve(row);
            }
          });
        }
      }
    });
  });
}

/**
 * Elimina una tarea
 * @param {number} id - ID de la tarea
 * @returns {Promise<boolean>}
 */
function deleteTask(id) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();

    db.run("DELETE FROM tasks WHERE id = ?", [id], function (err) {
      db.close();
      if (err) {
        reject(err);
      } else {
        // this.changes indica cuántas filas fueron afectadas
        resolve(this.changes > 0);
      }
    });
  });
}

/**
 * Cuenta las tareas por estado
 * @returns {Promise<Object>}
 */
function getTaskStats() {
  return new Promise((resolve, reject) => {
    const db = getDatabase();

    const query = `
      SELECT 
        status,
        COUNT(*) as count
      FROM tasks
      GROUP BY status
    `;

    db.all(query, [], (err, rows) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        const stats = {
          todo: 0,
          "in-progress": 0,
          done: 0,
          total: 0,
        };

        rows.forEach((row) => {
          stats[row.status] = row.count;
          stats.total += row.count;
        });

        resolve(stats);
      }
    });
  });
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
};
