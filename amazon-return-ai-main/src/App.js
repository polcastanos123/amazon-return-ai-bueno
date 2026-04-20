import React, { useEffect, useState } from "react";

function App() {
  const [screen, setScreen] = useState("landing");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (token) {
      fetch('/api/returns', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error();
        }
      })
      .then(() => {
        setScreen("dashboard");
      })
      .catch(() => {
        setToken(null);
      });
    }
  }, [token]);

  const handleRegister = async (name, email, password) => {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    if (res.ok) {
      alert("Usuario registrado correctamente");
      setScreen("login");
    } else {
      const data = await res.json();
      alert(data.message);
    }
  };

  const handleLogin = async (email, password) => {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) {
      const data = await res.json();
      setToken(data.token);
      setUser(data.user);
      setScreen("dashboard");
    } else {
      const data = await res.json();
      alert(data.message);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setScreen("landing");
  };

  return (
    <div style={styles.app}>
      <header style={styles.topbar}>
        <div
          style={styles.brand}
          onClick={() => setScreen("landing")}
        >
          Amazon Returns AI
        </div>
        <div style={styles.topbarSubtitle}>
          Sistema inteligente de devoluciones con IA
        </div>
      </header>

      {screen === "landing" && (
        <Landing
          onGoToRegister={() => setScreen("register")}
          onGoToLogin={() => setScreen("login")}
        />
      )}

      {screen === "register" && (
        <PageWrapper>
          <Register
            onRegister={handleRegister}
            onGoToLogin={() => setScreen("login")}
          />
        </PageWrapper>
      )}

      {screen === "login" && (
        <PageWrapper>
          <Login
            onLogin={handleLogin}
            onGoToRegister={() => setScreen("register")}
          />
        </PageWrapper>
      )}

      {screen === "dashboard" && user && (
        <PageWrapper>
          <Dashboard user={user} onLogout={handleLogout} token={token} />
        </PageWrapper>
      )}
    </div>
  );
}

function PageWrapper({ children }) {
  return <main style={styles.pageWrapper}>{children}</main>;
}

function Landing({ onGoToRegister, onGoToLogin }) {
  return (
    <main style={styles.landingMain}>
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          <p style={styles.heroTag}>Amazon · IA para productividad</p>

          <h1 style={styles.heroTitle}>
            Gestión inteligente de devoluciones con IA
          </h1>

          <p style={styles.heroDescription}>
            Automatiza la clasificación, análisis y seguimiento de devoluciones
            en Amazon. Reduce costes logísticos, acelera reembolsos y mejora la
            eficiencia operativa.
          </p>

          <div style={styles.heroButtons}>
            <button style={styles.primaryButton} onClick={onGoToRegister}>
              Crear cuenta
            </button>

            <button style={styles.outlineButton} onClick={onGoToLogin}>
              Iniciar sesión
            </button>
          </div>
        </div>

        <div style={styles.heroCard}>
          <h3 style={styles.heroCardTitle}>¿Qué permite el sistema?</h3>
          <ul style={styles.heroList}>
            <li>Registrar devoluciones de forma estructurada</li>
            <li>Clasificar incidencias automáticamente con IA</li>
            <li>Detectar posibles fraudes</li>
            <li>Visualizar devoluciones en un dashboard</li>
            <li>Optimizar tiempos de resolución</li>
          </ul>
        </div>
      </section>

      <section style={styles.benefitsSection}>
        <h2 style={styles.sectionTitle}>Beneficios principales</h2>

        <div style={styles.benefitsGrid}>
          <div style={styles.benefitBox}>
            <h3 style={styles.benefitTitle}>Ahorro de tiempo</h3>
            <p style={styles.benefitText}>
              Reduce el tiempo necesario para revisar y procesar devoluciones.
            </p>
          </div>

          <div style={styles.benefitBox}>
            <h3 style={styles.benefitTitle}>Automatización</h3>
            <p style={styles.benefitText}>
              Menos tareas manuales y más eficiencia en el flujo de trabajo.
            </p>
          </div>

          <div style={styles.benefitBox}>
            <h3 style={styles.benefitTitle}>Menos fraude</h3>
            <p style={styles.benefitText}>
              Identifica patrones sospechosos y mejora el control interno.
            </p>
          </div>

          <div style={styles.benefitBox}>
            <h3 style={styles.benefitTitle}>Mejor soporte</h3>
            <p style={styles.benefitText}>
              Centraliza la información y mejora la trazabilidad del proceso.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Empieza a optimizar devoluciones con IA</h2>
        <p style={styles.ctaText}>
          Una solución diseñada para modernizar la gestión de devoluciones en Amazon.
        </p>
        <button style={styles.primaryButton} onClick={onGoToRegister}>
          Probar ahora
        </button>
      </section>
    </main>
  );
}

function Register({ onRegister, onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onRegister(name, email, password);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.cardTitle}>Crear cuenta</h2>
      <p style={styles.cardSubtitle}>
        Regístrate para acceder al sistema de gestión inteligente de devoluciones.
      </p>

      <form onSubmit={submit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Nombre</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="tuemail@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Contraseña</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Introduce una contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button style={{ ...styles.primaryButton, width: "100%" }} type="submit">
          Registrarse
        </button>
      </form>

      <div style={styles.formFooter}>
        ¿Ya tienes cuenta?{" "}
        <span style={styles.link} onClick={onGoToLogin}>
          Inicia sesión
        </span>
      </div>
    </div>
  );
}

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.cardTitle}>Iniciar sesión</h2>
      <p style={styles.cardSubtitle}>
        Accede al panel de control de devoluciones inteligentes.
      </p>

      <form onSubmit={submit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="tuemail@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Contraseña</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Introduce tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button style={{ ...styles.primaryButton, width: "100%" }} type="submit">
          Entrar al sistema
        </button>
      </form>

      <div style={styles.formFooter}>
        ¿No tienes cuenta?{" "}
        <span style={styles.link} onClick={onGoToRegister}>
          Regístrate
        </span>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout, token }) {
  const [returns, setReturns] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [productName, setProductName] = useState("");
  const [reason, setReason] = useState("");
  const [priority, setPriority] = useState("media");

  useEffect(() => {
    fetch('/api/returns', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      const normalized = data.map(item => ({ ...item, id: item.id || item._id }));
      setReturns(normalized);
    });
  }, [token]);

  const handleCreateReturn = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/returns', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ orderId, productName, reason, priority })
    });
    if (res.ok) {
      const newReturn = await res.json();
      setReturns([{ ...newReturn, id: newReturn.id || newReturn._id }, ...returns]);
      setOrderId("");
      setProductName("");
      setReason("");
      setPriority("media");
    }
  };

  const changeStatus = async (id) => {
    const res = await fetch(`/api/returns/${id}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const updatedReturn = await res.json();
      const normalized = { ...updatedReturn, id: updatedReturn.id || updatedReturn._id };
      setReturns(returns.map(r => r.id === id ? normalized : r));
    }
  };

  return (
    <div style={styles.dashboardCard}>
      <div style={styles.dashboardHeader}>
        <div>
          <h2 style={styles.dashboardTitle}>Panel de devoluciones</h2>
          <p style={styles.dashboardSubtitle}>
            Bienvenido, <strong>{user.name}</strong>. Gestiona las devoluciones desde este panel.
          </p>
          <div style={styles.badge}>Sesión activa</div>
        </div>

        <button style={styles.secondaryButton} onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>{returns.length}</div>
          <div style={styles.statLabel}>Devoluciones creadas</div>
        </div>

        <div style={styles.statBox}>
          <div style={styles.statNumber}>
            {returns.filter((r) => r.status === "en revisión").length}
          </div>
          <div style={styles.statLabel}>En revisión</div>
        </div>

        <div style={styles.statBox}>
          <div style={styles.statNumber}>
            {returns.filter((r) => r.priority === "alta").length}
          </div>
          <div style={styles.statLabel}>Prioridad alta</div>
        </div>
      </div>

      <div style={styles.infoBox}>
        <h3 style={{ marginBottom: 12, color: "#131921" }}>
          Crear nueva devolución
        </h3>

        <form onSubmit={handleCreateReturn} style={styles.formGrid}>
          <input
            style={styles.input}
            type="text"
            placeholder="ID del pedido"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="text"
            placeholder="Nombre del producto"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="text"
            placeholder="Motivo de devolución"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />

          <select
            style={styles.input}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="baja">Prioridad baja</option>
            <option value="media">Prioridad media</option>
            <option value="alta">Prioridad alta</option>
          </select>

          <button
            type="submit"
            style={{ ...styles.primaryButton, width: "100%", minWidth: "unset" }}
          >
            Crear devolución
          </button>
        </form>
      </div>

      <div style={{ marginTop: 30 }}>
        <h3 style={{ marginBottom: 18, color: "#131921" }}>
          Devoluciones registradas
        </h3>

        {returns.length === 0 ? (
          <div style={styles.infoBox}>
            <p style={{ color: "#565959" }}>
              Todavía no has creado devoluciones.
            </p>
          </div>
        ) : (
          <div style={styles.returnList}>
            {returns.map((item) => (
              <div key={item.id} style={styles.returnCard}>
                <div style={styles.returnTop}>
                  <div>
                    <h4 style={styles.returnTitle}>{item.productName}</h4>
                    <p style={styles.returnText}>
                      <strong>Pedido:</strong> {item.orderId}
                    </p>
                    <p style={styles.returnText}>
                      <strong>Motivo:</strong> {item.reason}
                    </p>
                    <p style={styles.returnText}>
                      <strong>Fecha:</strong> {item.date}
                    </p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div style={styles.priorityBadge(item.priority)}>
                      {item.priority}
                    </div>
                    <div style={styles.statusBadge(item.status)}>
                      {item.status}
                    </div>
                  </div>
                </div>

                <button
                  style={{ ...styles.secondaryButton, marginTop: 14 }}
                  onClick={() => changeStatus(item.id)}
                >
                  Cambiar estado
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#eaeded",
  },
  topbar: {
    backgroundColor: "#131921",
    color: "white",
    padding: "18px 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    flexWrap: "wrap",
    gap: "8px",
  },
  brand: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#ff9900",
    cursor: "pointer",
  },
  topbarSubtitle: {
    fontSize: "14px",
    color: "#d5d9d9",
  },
  landingMain: {
    width: "100%",
  },
  heroSection: {
    background: "linear-gradient(135deg, #131921 0%, #232f3e 100%)",
    color: "white",
    padding: "80px 40px",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: "40px",
    alignItems: "center",
  },
  heroContent: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  heroTag: {
    color: "#ff9900",
    fontWeight: "bold",
    marginBottom: "14px",
    fontSize: "15px",
  },
  heroTitle: {
    fontSize: "56px",
    lineHeight: 1.1,
    marginBottom: "22px",
    fontWeight: "bold",
  },
  heroDescription: {
    fontSize: "20px",
    color: "#d5d9d9",
    lineHeight: 1.7,
    marginBottom: "30px",
    maxWidth: "650px",
  },
  heroButtons: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  heroCard: {
    background: "white",
    color: "#111",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    maxWidth: "460px",
    width: "100%",
  },
  heroCardTitle: {
    color: "#232f3e",
    fontSize: "28px",
    marginBottom: "18px",
  },
  heroList: {
    paddingLeft: "20px",
    color: "#37475a",
    lineHeight: 1.9,
    fontSize: "16px",
  },
  benefitsSection: {
    padding: "70px 40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "40px",
    color: "#131921",
    marginBottom: "40px",
  },
  benefitsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
  },
  benefitBox: {
    background: "white",
    borderRadius: "18px",
    padding: "28px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
  benefitTitle: {
    color: "#ff9900",
    fontSize: "22px",
    marginBottom: "12px",
  },
  benefitText: {
    color: "#565959",
    lineHeight: 1.7,
  },
  ctaSection: {
    backgroundColor: "#232f3e",
    color: "white",
    textAlign: "center",
    padding: "70px 30px",
  },
  ctaTitle: {
    fontSize: "42px",
    marginBottom: "16px",
  },
  ctaText: {
    fontSize: "18px",
    color: "#d5d9d9",
    marginBottom: "28px",
  },
  pageWrapper: {
    minHeight: "calc(100vh - 76px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #232f3e 0%, #37475a 100%)",
  },
  card: {
    width: "100%",
    maxWidth: "460px",
    background: "white",
    borderRadius: "18px",
    padding: "32px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
  },
  dashboardCard: {
    width: "100%",
    maxWidth: "900px",
    background: "white",
    borderRadius: "18px",
    padding: "32px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
  },
  cardTitle: {
    fontSize: "30px",
    fontWeight: "bold",
    color: "#131921",
    marginBottom: "10px",
  },
  cardSubtitle: {
    color: "#565959",
    fontSize: "15px",
    marginBottom: "24px",
    lineHeight: 1.5,
  },
  formGroup: {
    marginBottom: "18px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#111",
  },
  input: {
    width: "100%",
    padding: "14px 14px",
    border: "1px solid #cfd4d4",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
  },
  primaryButton: {
    backgroundColor: "#ff9900",
    color: "#111",
    border: "none",
    borderRadius: "10px",
    padding: "14px 18px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    minWidth: "180px",
  },
  outlineButton: {
    backgroundColor: "transparent",
    color: "white",
    border: "2px solid white",
    borderRadius: "10px",
    padding: "14px 18px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    minWidth: "180px",
  },
  secondaryButton: {
    backgroundColor: "#232f3e",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 18px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  formFooter: {
    marginTop: "18px",
    textAlign: "center",
    color: "#565959",
    fontSize: "14px",
  },
  link: {
    color: "#007185",
    fontWeight: "bold",
    cursor: "pointer",
  },
  dashboardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "28px",
    gap: "16px",
    flexWrap: "wrap",
  },
  dashboardTitle: {
    fontSize: "32px",
    color: "#131921",
    fontWeight: "bold",
  },
  dashboardSubtitle: {
    color: "#565959",
    marginTop: "6px",
  },
  badge: {
    display: "inline-block",
    backgroundColor: "#fff3cd",
    color: "#8a5a00",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    marginTop: "10px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "18px",
    marginBottom: "28px",
  },
  statBox: {
    background: "#f7fafa",
    border: "1px solid #e3e6e6",
    borderRadius: "14px",
    padding: "20px",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#ff9900",
    marginBottom: "8px",
  },
  statLabel: {
    color: "#37475a",
    fontSize: "14px",
    fontWeight: "bold",
  },
  infoBox: {
    background: "#f9fafb",
    border: "1px solid #e3e6e6",
    borderRadius: "14px",
    padding: "22px",
    marginTop: "20px",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "14px",
  },
  returnList: {
    display: "grid",
    gap: "16px",
  },
  returnCard: {
    background: "#f9fafb",
    border: "1px solid #e3e6e6",
    borderRadius: "14px",
    padding: "20px",
  },
  returnTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },
  returnTitle: {
    fontSize: "20px",
    color: "#131921",
    marginBottom: "10px",
  },
  returnText: {
    color: "#565959",
    marginBottom: "6px",
    lineHeight: 1.5,
  },
  priorityBadge: (priority) => ({
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    marginBottom: "8px",
    backgroundColor:
      priority === "alta"
        ? "#fee2e2"
        : priority === "media"
        ? "#fef3c7"
        : "#dcfce7",
    color:
      priority === "alta"
        ? "#991b1b"
        : priority === "media"
        ? "#92400e"
        : "#166534",
  }),
  statusBadge: (status) => ({
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    backgroundColor:
      status === "resuelta"
        ? "#dcfce7"
        : status === "en revisión"
        ? "#dbeafe"
        : "#f3f4f6",
    color:
      status === "resuelta"
        ? "#166534"
        : status === "en revisión"
        ? "#1d4ed8"
        : "#374151",
  }),
};

export default App;