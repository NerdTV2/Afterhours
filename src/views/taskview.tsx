import { useState } from 'react'
import TaskCard from '../components/TaskCard'
import type { Task } from '../types'

type TasksViewProps = {
  openTasks: Task[]
  doneTasks: Task[]
  onAddTask: (title: string) => void
  onToggleTask: (id: number) => void
  onDeleteTask: (id: number) => void
  onDeleteDone: () => void
  onBack: () => void
}

function taskview({
  openTasks,
  doneTasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onDeleteDone,
  onBack
}: TasksViewProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const handleAdd = () => {
    onAddTask(newTaskTitle)
    setNewTaskTitle('')
  }

  return (
    <section className="tasks-view">
      <h1>Tasks</h1>
      <p>Deine Aufgaben. Dein Fokus.</p>

      <div className="task-form">
        <input
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Neue Aufgabe…"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleAdd()
            }
          }}
        />
        <button onClick={handleAdd}>Hinzufügen</button>
      </div>

      <div className="task-list">
        <h2>{openTasks.length} Aufgaben</h2>

        {openTasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
        ))}
      </div>

      {doneTasks.length > 0 && (
        <div className="done-section">
          <div className="done-header">
            <h3>Erledigte Aufgaben</h3>
            <button className="delete-finished-button" onClick={onDeleteDone}>
              Alle löschen
            </button>
          </div>

          {doneTasks.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
          ))}
        </div>
      )}

      <button onClick={onBack}>Zurück zum Dashboard</button>
    </section>
  )
}

export default taskview