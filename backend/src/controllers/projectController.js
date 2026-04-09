const pool = require('../config/db');

// GET all projects for logged in user
const getProjects = async (req, res) => {
  try {
    const projects = await pool.query(
      'SELECT * FROM projects WHERE owner_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(projects.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// CREATE a new project
const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;

    const newProject = await pool.query(
      'INSERT INTO projects (title, description, owner_id) VALUES ($1, $2, $3) RETURNING *',
      [title, description, req.user.id]
    );

    res.status(201).json({
      message: '✅ Project created!',
      project: newProject.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE a project
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await pool.query(
      'SELECT * FROM projects WHERE id = $1 AND owner_id = $2',
      [id, req.user.id]
    );

    if (project.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await pool.query('DELETE FROM projects WHERE id = $1', [id]);

    res.json({ message: '✅ Project deleted!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getProjects, createProject, deleteProject };