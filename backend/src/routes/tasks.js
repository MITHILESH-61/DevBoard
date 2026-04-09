const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask
} = require('../controllers/taskController');

router.get('/:projectId/tasks', authMiddleware, getTasks);
router.post('/:projectId/tasks', authMiddleware, createTask);
router.put('/tasks/:id', authMiddleware, updateTaskStatus);
router.delete('/tasks/:id', authMiddleware, deleteTask);

module.exports = router;
