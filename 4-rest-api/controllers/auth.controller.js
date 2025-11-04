
/**
 * Controlador de Autenticación
 */

const User = require('../models/User');
const jwt = require('jsonwebtoken');

/**
 * Generar JWT token
 */
function generateToken(userId, username) {
  return jwt.sign(
    { userId, username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRATION || '24h' }
  );
}

/**
 * Registro de usuario
 */
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Validar datos
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Se requieren: username, email, password'
      });
    }
    
    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({
      where: { email }
    });
    
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Usuario existente',
        message: 'El email ya está registrado'
      });
    }
    
    // Crear usuario
    const user = await User.create({
      username,
      email,
      password
    });
    
    // Generar token
    const token = generateToken(user.id, user.username);
    
    console.log(`✅ Usuario registrado: ${username}`);
    
    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: {
        userId: user.id,
        username: user.username,
        email: user.email,
        token
      }
    });
    
  } catch (error) {
    console.error('❌ Error registrando usuario:', error);
    res.status(500).json({
      success: false,
      error: 'Error registrando usuario',
      message: error.message
    });
  }
};

/**
 * Login de usuario
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validar datos
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Se requieren: email, password'
      });
    }
    
    // Buscar usuario
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: 'Email o contraseña incorrectos'
      });
    }
    
    // Verificar contraseña
    const isValidPassword = await user.comparePassword(password);
    
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: 'Email o contraseña incorrectos'
      });
    }
    
    // Generar token
    const token = generateToken(user.id, user.username);
    
    console.log(`✅ Usuario logueado: ${user.username}`);
    
    res.json({
      success: true,
      message: 'Login exitoso',
      data: {
        userId: user.id,
        username: user.username,
        email: user.email,
        token
      }
    });
    
  } catch (error) {
    console.error('❌ Error en login:', error);
    res.status(500).json({
      success: false,
      error: 'Error en login',
      message: error.message
    });
  }
};
