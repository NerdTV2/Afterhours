import { useState } from 'react'
import './App.css'



const tasks = [
  {id: 1, title: "MC Server Build"},
  {id: 2, title: "Lightroom Alternative suchen"},
  {id: 3, title: "Afterhours Website Design"}
]



function App() {
  const [activeView, setActiveView] = useState('dashboard')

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
              <h3 className="h3">04</h3>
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

          <div className="dashboard-card">
            <h2>04 offene Aufgaben</h2>
            <p>Hier entsteht deine persönliche Aufgabenverwaltung.</p>
          </div>

          <button onClick={() => setActiveView('dashboard')}>
            Zurück zum Dashboard
          </button>
        </section>
      )}
    </main>
  )
}

export default App