const pool = require('../config/db');

// GET all tasks for a project
const getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await pool.query(
      'SELECT * FROM tasks WHERE project_id = $1 ORDER BY created_at DESC',
      [projectId]
    );

    res.json(tasks.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// CREATE a task
const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description } = req.body;

    const newTask = await pool.query(
      'INSERT INTO tasks (title, description, project_id) VALUES ($1, $2, $3) RETURNING *',
      [title, description, projectId]
    );

    res.status(201).json({
      message: '✅ Task created!',
      task: newTask.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// UPDATE task status
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ['todo', 'in-progress', 'done'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const updatedTask = await pool.query(
      'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (updatedTask.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({
      message: '✅ Task updated!',
      task: updatedTask.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

    res.json({ message: '✅ Task deleted!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getTasks, createTask, updateTaskStatus, deleteTask };