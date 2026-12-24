type DashboardViewProps = {
  openTaskCount: number
  onOpenTasks: () => void
}

function DashboardView({ openTaskCount, onOpenTasks }: DashboardViewProps) {
  return (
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
              onClick={onOpenTasks}
            >
              <div className="card-header">
                <span className="card-icon">☑</span>
                <h2>Tasks</h2>
              </div>
              <h3 className="h3">{openTaskCount}</h3>
              
     
        
       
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
  )
}

export default DashboardView