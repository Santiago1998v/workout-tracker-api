const taskModel = require("../models/taskModel");

// Estados válidos para las tareas
const VALID_STATUSES = ["todo", "in-progress", "done"];

/**
 * GET /tasks - Obtener todas las tareas
 * Query params: ?status=done|in-progress|todo
 */
async function getAllTasks(req, res) {
  try {
    const { status } = req.query;

    // Validar estado si se proporciona
    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        error: "Estado inválido",
        message: "Los estados válidos son: todo, in-progress, done",
      });
    }

    const tasks = await taskModel.getAllTasks(status);
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error en getAllTasks:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudieron obtener las tareas",
    });
  }
}

/**
 * GET /tasks/:id - Obtener una tarea específica por ID
 */
async function getTaskById(req, res) {
  try {
    const id = parseInt(req.params.id);

    // Validar que el ID sea un número válido
    if (isNaN(id)) {
      return res.status(400).json({
        error: "ID inválido",
        message: "El ID debe ser un número",
      });
    }

    const task = await taskModel.getTaskById(id);

    if (!task) {
      return res.status(404).json({
        error: "Tarea no encontrada",
        message: `No existe una tarea con el ID ${id}`,
      });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error("Error en getTaskById:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudo obtener la tarea",
    });
  }
}

/**
 * POST /tasks - Crear una nueva tarea
 */
async function createTask(req, res) {
  try {
    const { description, status } = req.body;

    // Validar que la descripción esté presente
    if (!description || description.trim() === "") {
      return res.status(400).json({
        error: "Datos inválidos",
        message: "La descripción es requerida y no puede estar vacía",
      });
    }

    // Validar que el status sea válido si se proporciona
    const validStatuses = ["todo", "in-progress", "done"];
    const taskStatus = status || "todo"; // Si no se envía, por defecto es "todo"

    if (!validStatuses.includes(taskStatus)) {
      return res.status(400).json({
        error: "Datos inválidos",
        message: `El status debe ser uno de los siguientes: ${validStatuses.join(
          ", "
        )}`,
      });
    }

    const now = new Date().toISOString();

    const taskData = {
      description: description.trim(),
      status: taskStatus,
      createdAt: now,
      updatedAt: now,
    };

    const newTask = await taskModel.createTask(taskData);

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error en createTask:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudo crear la tarea",
    });
  }
}

/**
 * PUT /tasks/:id - Actualizar completamente una tarea
 */
async function updateTask(req, res) {
  try {
    const id = parseInt(req.params.id);

    // Validar que el ID sea un número válido
    if (isNaN(id)) {
      return res.status(400).json({
        error: "ID inválido",
        message: "El ID debe ser un número",
      });
    }

    // Verificar que la tarea existe
    const existingTask = await taskModel.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({
        error: "Tarea no encontrada",
        message: `No existe una tarea con el ID ${id}`,
      });
    }

    const { description, status } = req.body;
    const updates = { updatedAt: new Date().toISOString() };

    // Validar y agregar descripción si se proporciona
    if (description !== undefined) {
      if (!description || description.trim() === "") {
        return res.status(400).json({
          error: "Datos inválidos",
          message: "La descripción no puede estar vacía",
        });
      }
      updates.description = description.trim();
    }

    // Validar y agregar estado si se proporciona
    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          error: "Estado inválido",
          message: "Los estados válidos son: todo, in-progress, done",
        });
      }
      updates.status = status;
    }

    const updatedTask = await taskModel.updateTask(id, updates);

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Error en updateTask:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudo actualizar la tarea",
    });
  }
}

/**
 * PATCH /tasks/:id - Actualizar parcialmente una tarea (solo estado)
 */
async function updateTaskStatus(req, res) {
  try {
    const id = parseInt(req.params.id);

    // Validar que el ID sea un número válido
    if (isNaN(id)) {
      return res.status(400).json({
        error: "ID inválido",
        message: "El ID debe ser un número",
      });
    }

    // Verificar que la tarea existe
    const existingTask = await taskModel.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({
        error: "Tarea no encontrada",
        message: `No existe una tarea con el ID ${id}`,
      });
    }

    const { status } = req.body;

    // Validar que el estado esté presente y sea válido
    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        error: "Estado inválido",
        message:
          "El estado es requerido. Estados válidos: todo, in-progress, done",
      });
    }

    const updates = {
      status: status,
      updatedAt: new Date().toISOString(),
    };

    const updatedTask = await taskModel.updateTask(id, updates);

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Error en updateTaskStatus:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudo actualizar el estado de la tarea",
    });
  }
}

/**
 * DELETE /tasks/:id - Eliminar una tarea
 */
async function deleteTask(req, res) {
  try {
    const id = parseInt(req.params.id);

    // Validar que el ID sea un número válido
    if (isNaN(id)) {
      return res.status(400).json({
        error: "ID inválido",
        message: "El ID debe ser un número",
      });
    }

    const deleted = await taskModel.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({
        error: "Tarea no encontrada",
        message: `No existe una tarea con el ID ${id}`,
      });
    }

    // Usar 204 No Content según buenas prácticas REST
    res.status(204).send();
  } catch (error) {
    console.error("Error en deleteTask:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudo eliminar la tarea",
    });
  }
}

/**
 * GET /tasks/stats - Obtener estadísticas de tareas
 */
async function getTaskStats(req, res) {
  try {
    const stats = await taskModel.getTaskStats();
    res.status(200).json(stats);
  } catch (error) {
    console.error("Error en getTaskStats:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "No se pudieron obtener las estadísticas",
    });
  }
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  getTaskStats,
};
