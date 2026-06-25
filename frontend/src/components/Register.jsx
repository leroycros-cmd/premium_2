import { useState } from 'react';

function Register({ onBackToLogin, onRegisterUser }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();

    if (!nombre || !correo || !password) {
      alert('Complete todos los campos');
      return;
    };

   const newUser = {
  nombre,
  correo,
  password,
};

onRegisterUser(newUser);

alert('Usuario registrado correctamente');
};

return (
    <div className="login-container">
      <div className="login-card">
        <h2>Crear cuenta</h2>
        <p>Regístrate para usar Premium 2</p>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">Nombre completo</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingrese su nombre"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="Ingrese su correo"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Cree una contraseña"
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Registrarse
          </button>

          <button
            type="button"
            className="btn btn-link w-100 mt-3"
            onClick={onBackToLogin}
          >
            Ya tengo cuenta
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
