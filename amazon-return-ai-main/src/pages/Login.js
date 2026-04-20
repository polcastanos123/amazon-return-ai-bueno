import { useState } from "react";

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="card">
      <h2 className="card-title">Iniciar sesión</h2>
      <p className="card-subtitle">
        Accede al panel de control de devoluciones inteligentes.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            placeholder="tuemail@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Contraseña</label>
          <input
            className="form-input"
            type="password"
            placeholder="Introduce tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn-primary" type="submit">
          Entrar al sistema
        </button>
      </form>

      <div className="form-footer">
        ¿No tienes cuenta?{" "}
        <span className="form-link" onClick={onGoToRegister}>
          Regístrate
        </span>
      </div>
    </div>
  );
}

export default Login;