
const { getDB } = require('../config/database');
const bcrypt = require('bcrypt');


//creacion de usiarios ... esto es el POST

async function registerUser(req, res) {
  try {
    const { nombre, correo, password } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({
        message: 'Nombre, correo y contraseña son obligatorios'
      });
    }

    const db = getDB();
    const usersCollection = db.collection('users');

    const userExists = await usersCollection.findOne({ correo });

    if (userExists) {
      return res.status(400).json({
        message: 'Este correo ya está registrado'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      nombre,
      correo,
      password: hashedPassword, // Almacena la contraseña hasheada
      createdAt: new Date()
    };

    const result = await usersCollection.insertOne(newUser);

    res.status(201).json({
      message: 'Usuario registrado correctamente',
      userId: result.insertedId
    });

  } catch (error) {
    console.error('Error registrando usuario:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

async function loginUser(req, res) {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({
        message: 'Correo y contraseña son obligatorios'
      });
    }

    const db = getDB();
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ correo });

    if (!user) {
      return res.status(404).json({
        message: 'Usuario no encontrado'
      });
    }

    const isValidPassword = await bcrypt.compare(
  password,
  user.password
);

if (!isValidPassword) {
  return res.status(401).json({
    message: 'Contraseña incorrecta'
  });
}
    res.status(200).json({
  message: 'Inicio de sesión exitoso',
  user: {
    id: user._id,
    nombre: user.nombre,
    correo: user.correo
  },
});

  } catch (error) {
    console.error('Error iniciando sesión:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}

 //lectura de usuarios ...esto es el GET
async function getUsers(req, res) {
  try {

      const db = getDB();
    const usersCollection = db.collection('users');

    const users = await usersCollection.find({}, { projection: { password: 0 } }).toArray();

    res.status(200).json(users);

  } catch (error) {
    console.error('Error obteniendo usuarios:', error);

    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
}


module.exports = {
  registerUser,
  loginUser,
  getUsers
};