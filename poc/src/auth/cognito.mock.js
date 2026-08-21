const jwt = require('jsonwebtoken');

// Simula Amazon Cognito User Pool: emite un JWT real (firmado) con un secreto local.
const SECRET = 'lease-poc-mock-secret';

function login(req, res) {
  const { ruc, rolUsuario } = req.body;
  if (!ruc) return res.status(400).json({ error: 'ruc es requerido' });

  const token = jwt.sign({ sub: ruc, rol: rolUsuario || 'CLIENTE' }, SECRET, { expiresIn: '2h' });
  res.json({ token, tokenType: 'Bearer', expiresIn: 7200 });
}

module.exports = { login, SECRET };
