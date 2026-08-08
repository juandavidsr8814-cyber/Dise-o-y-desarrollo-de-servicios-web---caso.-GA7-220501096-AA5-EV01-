const User = require('../models/User');

/**
 * Controlador para registrar un nuevo usuario
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} res - Objeto de respuesta de Express
 */
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message:'Por favor, proporcione usuario y contraseña',
      });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message:'El nombre de usuario ya está registrado',
      });
    }

    const user = new User({ username, password });
    await user.save();

    res.status(201).json({
      success: true,
      message:'Usuario registrado exitosamente',
      data: {
        id: user._id,
        username: user.username,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      message:'Error en el servidor al registrar usuario',
      error: error.message,
    });
  }
};

/**
 * Controlador para iniciar sesión
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} res - Objeto de respuesta de Express
 */
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message:'Por favor, proporcione usuario y contraseña',
      });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({
        success: false,
        message:'Error en la autenticación: usuario no encontrado',
      });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message:'Error en la autenticación: contraseña incorrecta',
      });
    }

    res.status(200).json({
      success: true,
      message:'Autenticación satisfactoria',
      data: {
        id: user._id,
        username: user.username,
        lastLogin: new Date(),
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message:'Error en el servidor al iniciar sesión',
      error: error.message,
    });
  }
};