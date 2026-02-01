import React, { useState, useEffect } from 'react'
import { FaClipboardList, FaPlus, FaLightbulb, FaTrash, FaCheckCircle, FaClock, FaBook, FaRocket, FaStar, FaMagic } from 'react-icons/fa'
import { BsPencilSquare } from 'react-icons/bs'
import styles from './TodoApp.module.css'

const PRIORITY_LEVELS = {
  low: { label: 'Low', color: '#4caf50' },
  medium: { label: 'Medium', color: '#ff9800' },
  high: { label: 'High', color: '#f44336' }
}

function TodoApp() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all') // all, active, completed

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks')
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error)
      }
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = (e) => {
    e.preventDefault()
    if (taskInput.trim()) {
      const newTask = {
        id: Date.now(),
        text: taskInput.trim(),
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString()
      }
      setTasks([...tasks, newTask])
      setTaskInput('')
      setPriority('medium')
    }
  }

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handlePriorityChange = (id, newPriority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, priority: newPriority } : task
    ))
  }

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed)
      case 'completed':
        return tasks.filter(task => task.completed)
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()

  const getEmptyMessage = () => {
    if (filter === 'all') {
      return (
        <div className={styles.emptyState}>
          <p className={styles.emptyIcon}><FaMagic /></p>
          <p className={styles.emptyMessage}>Your task list is empty!</p>
          <p className={styles.emptyHint}>Start by adding your first task above. You've got this! <FaRocket /></p>
        </div>
      )
    } else if (filter === 'active') {
      return (
        <div className={styles.emptyState}>
          <p className={styles.emptyIcon}><FaCheckCircle /></p>
          <p className={styles.emptyMessage}>Wow! All tasks are completed!</p>
          <p className={styles.emptyHint}>You're doing amazing! Time to add some new goals? <FaRocket /></p>
        </div>
      )
    } else {
      return (
        <div className={styles.emptyState}>
          <p className={styles.emptyIcon}><BsPencilSquare /></p>
          <p className={styles.emptyMessage}>No completed tasks yet</p>
          <p className={styles.emptyHint}>Complete some tasks to see them here! Keep going! <FaStar /></p>
        </div>
      )
    }
  }

  const completedCount = tasks.filter(t => t.completed).length
  const activeCount = tasks.filter(t => !t.completed).length

  return (
    <div className={styles.todoApp}>
      <div className={styles.welcomeMessage}>
        <h3><FaClipboardList /> Your Personal Task Manager</h3>
        <p>Stay organized and get things done! Your tasks are automatically saved.</p>
      </div>

      <form onSubmit={handleAddTask} className={styles.taskForm}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="What do you need to do?"
            className={styles.taskInput}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className={styles.prioritySelect}
            title="Set the priority level for this task"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <button type="submit" className={styles.addButton} disabled={!taskInput.trim()}>
            <FaPlus /> Add Task
          </button>
        </div>
        {!taskInput.trim() && (
          <p className={styles.inputHint}><FaLightbulb /> Tip: Type your task and press Enter or click Add Task</p>
        )}
      </form>

      {tasks.length > 0 && (
        <div className={styles.statsBar}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{tasks.length}</span>
            <span className={styles.statLabel}>Total Tasks</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{activeCount}</span>
            <span className={styles.statLabel}>Active</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{completedCount}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          {completedCount > 0 && (
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{Math.round((completedCount / tasks.length) * 100)}%</span>
              <span className={styles.statLabel}>Progress</span>
            </div>
          )}
        </div>
      )}

      <div className={styles.filterButtons}>
          <button
          onClick={() => setFilter('all')}
          className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
          title="View all your tasks"
        >
          <FaBook /> All ({tasks.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`${styles.filterButton} ${filter === 'active' ? styles.active : ''}`}
          title="View tasks you still need to complete"
        >
          <FaClock /> Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`${styles.filterButton} ${filter === 'completed' ? styles.active : ''}`}
          title="View your completed tasks"
        >
          <FaCheckCircle /> Completed ({completedCount})
        </button>
      </div>

      <div className={styles.taskList}>
        {filteredTasks.length === 0 ? (
          getEmptyMessage()
        ) : (
          filteredTasks.map(task => (
            <div
              key={task.id}
              className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}
            >
              <div className={styles.taskContent}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id)}
                  className={styles.checkbox}
                  title={task.completed ? "Mark as incomplete" : "Mark as complete"}
                />
                <span className={styles.taskText}>{task.text}</span>
                <div className={styles.priorityBadge} style={{ backgroundColor: PRIORITY_LEVELS[task.priority].color }}>
                  {PRIORITY_LEVELS[task.priority].label}
                </div>
                <select
                  value={task.priority}
                  onChange={(e) => handlePriorityChange(task.id, e.target.value)}
                  className={styles.priorityChange}
                  onClick={(e) => e.stopPropagation()}
                  title="Change task priority"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className={styles.deleteButton}
                title="Delete this task"
              >
                <FaTrash /> Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TodoApp
