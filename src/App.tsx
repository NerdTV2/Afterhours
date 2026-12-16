import { useState, useEffect } from 'react'
import './App.css'

type Task = {
  id: number
  title: string
  completed: boolean
}

const initialTasks: Task[] = [
  {id: 1, title: "MC Server Build", completed: false},
  {id: 2, title: "Lightroom Alternative suchen", completed: false},
  {id: 3, title: "Afterhours Website Design", completed: false},
  {id: 4, title: "Afterhours Website Build", completed: false},
]



function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [tasks, setTasks] = useState<Task[]>(() => {
  const savedTasks = localStorage.getItem('tasks')
  return savedTasks ? JSON.parse(savedTasks) : initialTasks
})

const [newTaskTitle, setNewTaskTitle] = useState('')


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

  const addTask = () => {
    if (newTaskTitle.trim() === '') return


    


    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      completed: false
    }

    setTasks([...tasks, newTask])
    setNewTaskTitle('')
  }
  const openTasks = tasks.filter((task: Task) => !task.completed)
  const doneTasks = tasks.filter((task: Task) => task.completed)
  const deleteDoneTasks = () =>
        {
          if (!window.confirm('Wirklich löschen?')) return
          setTasks(tasks.filter((task: Task) => !task.completed))
        }

  return (
    <main>
      {activeView === 'dashboard' ? (
        <>
          <img
            src="/favicon.svg"
            alt="Afterhours Logo"
            width={250}
            height={250}
          />

          <header className="header">
            <h1>AFTERHOURS</h1>
            <p>Your night starts here.</p>
          </header>

          <div className="linie"></div>

          <div className="dashboard-grid">
            <section
              className="dashboard-card"
              onClick={() => setActiveView('tasks')}
            >
              <div className="card-header">
                <span className="card-icon">☑</span>
                <h2>Tasks</h2>
              </div>
              <h3 className="h3">{openTasks.length}</h3>
              
     
        
       
              <p>Tasks Öffnen</p>
            </section>

            <section className="dashboard-card">
              <div className="card-header">
                <span className="card-icon">☰</span>
                <h2>Projects</h2>
              </div>
              <h3 className="h3">02</h3>
              <p>Aktuelle Projekte</p>
            </section>

            <section className="dashboard-card">
              <div className="card-header">
                <span className="card-icon">🗒</span>
                <h2>Notes</h2>
              </div>
              <h3 className="h3">12</h3>
              <p>Notizen und Ideen</p>
            </section>

            <section className="dashboard-card">
              <div className="card-header">
                <span className="card-icon">◎</span>
                <h2>Goals</h2>
              </div>
              <h3 className="h3">03</h3>
              <p>Digitale Ziele</p>
            </section>
          </div>
        </>
      ) : (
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
                  addTask();
                }
              }}
            />
            <button onClick={addTask}>Hinzufügen</button>
          </div>

          <div className="task-list">
          <h2>{openTasks.length} Aufgaben</h2>

          {openTasks.map((task: Task) => (
            <div className="dashboard-card task-item" key={task.id}
              onClick={() => toggleTask(task.id)}
              style={{ textDecoration: task.completed ? 'line-through' : 'none', backgroundColor: task.completed ? '#ffffff82' : '#6a6a6a' }}>
              

              <h3>{task.title}</h3>
              <button onClick={(e) => {
                e.stopPropagation();
                deleteTask(task.id);
                }}>Löschen
              </button>
            </div>
          
            
          ))}
        </div>

        {doneTasks.length > 0 && (
          <div className="done-section">
            <div className="done-header">
              <h3>Erledigte Aufgaben</h3>
              <button className="delete-finished-button" onClick={deleteDoneTasks}> Alle löschen </button>
            </div>
            {doneTasks.map((task: Task) => (
              <div
                className="dashboard-card task-item"
                key={task.id}
                onClick={() => toggleTask(task.id)}
                style={{
                  textDecoration: 'line-through',
                  backgroundColor: '#ffffff82'
                }}
              >
                <h3 className="h3">{task.title}</h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteTask(task.id)
                  }}
                >
                  Löschen
                </button>
              </div>
            ))}
          </div>
        )}

        <button onClick={() => setActiveView('dashboard')}>
           Zurück zum Dashboard
        </button>
        
        </section>
      )}
    </main>
  )
}

export default App