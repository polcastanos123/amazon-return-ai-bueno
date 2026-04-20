import { useState } from "react";

function Register({ onRegister, onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(name, email, password);
  };

  return (
    <div className="card">
      <h2 className="card-title">Crear cuenta</h2>
      <p className="card-subtitle">
        Regístrate para acceder al sistema de gestión inteligente de devoluciones.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input
            className="form-input"
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
            placeholder="Introduce una contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn-primary" type="submit">
          Registrarse
        </button>
      </form>

      <div className="form-footer">
        ¿Ya tienes cuenta?{" "}
        <span className="form-link" onClick={onGoToLogin}>
          Inicia sesión
        </span>
      </div>
    </div>
  );
}

export default Register;