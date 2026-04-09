import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import * as api from '../api'

const STATUSES = ['todo', 'in-progress', 'done']

const STATUS_LABELS = {
  'todo': '📋 Todo',
  'in-progress': '⚙️ In Progress',
  'done': '✅ Done'
}

const STATUS_COLORS = {
  'todo': 'border-gray-700',
  'in-progress': 'border-yellow-500',
  'done': 'border-green-500'
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await api.getTasks(id)
      setTasks(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    if (!title.trim()) return
    setCreating(true)
    try {
      const res = await api.createTask(id, { title, description })
      setTasks([res.data.task, ...tasks])
      setTitle('')
      setDescription('')
    } catch (err) {
      console.error(err)
    } finally {
      setCreating(false)
    }
  }

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.updateTaskStatus(taskId, { status: newStatus })
      setTasks(tasks.map(t =>
        t.id === taskId ? { ...t, status: newStatus } : t
      ))
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (taskId) => {
    try {
      await api.deleteTask(taskId)
      setTasks(tasks.filter(t => t.id !== taskId))
    } catch (err) {
      console.error(err)
    }
  }

  const getTasksByStatus = (status) =>
    tasks.filter(t => t.status === status)

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-white transition text-sm"
          >
            ← Back
          </button>
          <h1 className="text-xl font-bold text-white">🚀 DevBoard</h1>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Create Task */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-10 border border-gray-800">
          <h2 className="text-lg font-semibold mb-4 text-white">➕ Add New Task</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-800 text-white rounded-lg px-4 py-3 outline-none border border-gray-700 focus:border-blue-500 transition"
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-gray-800 text-white rounded-lg px-4 py-3 outline-none border border-gray-700 focus:border-blue-500 transition"
            />
            <button
              onClick={handleCreate}
              disabled={creating}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              {creating ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </div>

        {/* Kanban Board */}
        {loading ? (
          <p className="text-gray-400">Loading tasks...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATUSES.map(status => (
              <div
                key={status}
                className={`bg-gray-900 rounded-2xl p-5 border-t-4 ${STATUS_COLORS[status]}`}
              >
                {/* Column Header */}
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-semibold text-white">
                    {STATUS_LABELS[status]}
                  </h3>
                  <span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded-full">
                    {getTasksByStatus(status).length}
                  </span>
                </div>

                {/* Tasks */}
                <div className="flex flex-col gap-3">
                  {getTasksByStatus(status).length === 0 ? (
                    <p className="text-gray-600 text-sm text-center py-8">
                      No tasks here
                    </p>
                  ) : (
                    getTasksByStatus(status).map(task => (
                      <div
                        key={task.id}
                        className="bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-gray-500 transition"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-white font-medium text-sm">
                            {task.title}
                          </h4>
                          <button
                            onClick={() => handleDelete(task.id)}
                            className="text-red-400 hover:text-red-300 text-xs ml-2"
                          >
                            🗑️
                          </button>
                        </div>

                        {task.description && (
                          <p className="text-gray-400 text-xs mb-3">
                            {task.description}
                          </p>
                        )}

                        {/* Status Buttons */}
                        <div className="flex gap-1 flex-wrap">
                          {STATUSES.filter(s => s !== status).map(s => (
                            <button
                              key={s}
                              onClick={() => handleStatusChange(task.id, s)}
                              className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded-lg transition"
                            >
                              → {STATUS_LABELS[s]}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}