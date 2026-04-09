const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  getProjects,
  createProject,
  deleteProject
} = require('../controllers/projectController');

// All routes protected by auth
router.get('/', authMiddleware, getProjects);
router.post('/', authMiddleware, createProject);
router.delete('/:id', authMiddleware, deleteProject);

module.exports = router;