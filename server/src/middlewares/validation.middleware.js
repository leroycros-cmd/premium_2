const { ObjectId } = require('mongodb');

/**
 * Valida que un valor sea un ObjectId válido
 * @param {string} id - ID a validar
 * @returns {boolean}
 */
function isValidObjectId(id) {
  if (!id || typeof id !== 'string') return false;
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
}

/**
 * Middleware para validar ObjectId en parámetros de ruta
 * Responde con 400 si el ID es inválido
 */
function validateObjectIdParam(paramName = 'id') {
  return (req, res, next) => {
    const id = req.params[paramName];

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        message: `${paramName} inválido. Debe ser un ObjectId válido`,
        received: id
      });
    }

    next();
  };
}

/**
 * Valida formato de fecha (YYYY-MM-DD)
 * @param {string} fecha
 * @returns {boolean}
 */
function isValidDate(fecha) {
  if (!fecha || typeof fecha !== 'string') return false;
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(fecha)) return false;
  const date = new Date(fecha);
  return date instanceof Date && !isNaN(date);
}

/**
 * Valida formato de hora (HH:mm)
 * @param {string} hora
 * @returns {boolean}
 */
function isValidTime(hora) {
  if (!hora || typeof hora !== 'string') return false;
  const regex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
  return regex.test(hora);
}

module.exports = {
  isValidObjectId,
  validateObjectIdParam,
  isValidDate,
  isValidTime
};
