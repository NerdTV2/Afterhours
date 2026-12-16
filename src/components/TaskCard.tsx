import type { Task } from '../types'

type TaskCardProps = {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div
      className="dashboard-card task-item"
      onClick={() => onToggle(task.id)}
      style={{
        textDecoration: task.completed ? 'line-through' : 'none',
        backgroundColor: task.completed ? '#ffffff82' : '#6a6a6a'
      }}
    >
      <h3>{task.title}</h3>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete(task.id)
        }}
      >
        Löschen
      </button>
    </div>
  )
}

export default TaskCard