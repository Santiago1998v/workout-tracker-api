const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

/**
 * @route   GET /api/v1/tasks/stats
 * @desc    Obtener estadísticas de tareas
 * @access  Public
 */
router.get("/stats", taskController.getTaskStats);

/**
 * @route   GET /api/v1/tasks
 * @desc    Obtener todas las tareas (con filtro opcional por estado)
 * @query   status - Filtrar por estado: todo, in-progress, done
 * @access  Public
 */
router.get("/", taskController.getAllTasks);

/**
 * @route   GET /api/v1/tasks/:id
 * @desc    Obtener una tarea específica por ID
 * @params  id - ID de la tarea
 * @access  Public
 */
router.get("/:id", taskController.getTaskById);

/**
 * @route   POST /api/v1/tasks
 * @desc    Crear una nueva tarea
 * @body    { description: string }
 * @access  Public
 */
router.post("/", taskController.createTask);

/**
 * @route   PUT /api/v1/tasks/:id
 * @desc    Actualizar completamente una tarea
 * @params  id - ID de la tarea
 * @body    { description?: string, status?: string }
 * @access  Public
 */
router.put("/:id", taskController.updateTask);

/**
 * @route   PATCH /api/v1/tasks/:id
 * @desc    Actualizar parcialmente una tarea (solo estado)
 * @params  id - ID de la tarea
 * @body    { status: string }
 * @access  Public
 */
router.patch("/:id", taskController.updateTaskStatus);

/**
 * @route   DELETE /api/v1/tasks/:id
 * @desc    Eliminar una tarea
 * @params  id - ID de la tarea
 * @access  Public
 */
router.delete("/:id", taskController.deleteTask);

module.exports = router;
