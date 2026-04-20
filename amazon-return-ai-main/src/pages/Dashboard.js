function Dashboard({ user, onLogout }) {
  return (
    <div className="card-large">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Panel de devoluciones</h2>
          <p className="dashboard-subtitle">
            Bienvenido, <strong>{user.name}</strong>. Has iniciado sesión correctamente.
          </p>
          <div className="badge">Sesión activa</div>
        </div>

        <button className="btn-secondary" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-box">
          <div className="stat-number">124</div>
          <div className="stat-label">Devoluciones procesadas</div>
        </div>

        <div className="stat-box">
          <div className="stat-number">18</div>
          <div className="stat-label">Casos en revisión</div>
        </div>

        <div className="stat-box">
          <div className="stat-number">92%</div>
          <div className="stat-label">Precisión estimada IA</div>
        </div>
      </div>

      <div className="info-box">
        <h3>Resumen del sistema</h3>
        <p>
          Este dashboard representa el acceso principal al MVP de gestión de
          devoluciones en Amazon. Desde aquí se podrá registrar incidencias,
          visualizar el estado de cada devolución y aplicar inteligencia
          artificial para clasificar, priorizar y detectar posibles fraudes.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;