const jwt = require('jsonwebtoken');
const { SECRET } = require('./cognito.mock');

// Simula el "Autorizador de Cognito" del API Gateway: exige el Token JWT del diagrama.
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Token JWT requerido (Amazon Cognito)' });

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

module.exports = { requireAuth };
