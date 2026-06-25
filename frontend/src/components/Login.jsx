import { useState } from 'react';

function Login({ onLogin, onShowRegister }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    onLogin(usuario, password);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Premium 2</h2>
        <p>Inicia sesión para continuar</p>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Usuario</label>
            <input
              type="text"
              className="form-control"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Ingrese su usuario"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
            />
          </div>

        <button className="btn btn-primary w-100" type="submit">
              Entrar
        </button>
        
        
          <button
  type="button"
  className="btn btn-link w-100 mt-3"
  onClick={onShowRegister}
>
  Crear cuenta
</button>
        </form>
      </div>
    </div>
  );
}

export default Login;