import { useState, useEffect } from 'react'
import './App.css'
import type { Task } from './types'
import DashboardView from './views/dashboardview'
import TasksView from './views/taskview'

const initialTasks: Task[] = [
  { id: 1, title: 'MC Server Build', completed: false },
  { id: 2, title: 'Lightroom Alternative suchen', completed: false },
  { id: 3, title: 'Afterhours Website Design', completed: false },
  { id: 4, title: 'Afterhours Website Build', completed: false }
]

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : initialTasks
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const toggleTask = (id: number) => {
    setTasks(tasks.map((task: Task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        }
      }

      return task
    }))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task: Task) => task.id !== id))
  }

  const addTask = (title: string) => {
    if (title.trim() === '') return

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      completed: false
    }

    setTasks([...tasks, newTask])
  }

  const openTasks = tasks.filter((task: Task) => !task.completed)
  const doneTasks = tasks.filter((task: Task) => task.completed)

  const deleteDoneTasks = () => {
    if (!window.confirm('Wirklich löschen?')) return
    setTasks(tasks.filter((task: Task) => !task.completed))
  }

  return (
    <main>
      {activeView === 'dashboard' ? (
        <DashboardView
          openTaskCount={openTasks.length}
          onOpenTasks={() => setActiveView('tasks')}
        />
      ) : (
        <TasksView
          openTasks={openTasks}
          doneTasks={doneTasks}
          onAddTask={addTask}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onDeleteDone={deleteDoneTasks}
          onBack={() => setActiveView('dashboard')}
        />
      )}
    </main>
  )
}

export default App