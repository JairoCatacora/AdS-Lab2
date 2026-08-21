const express = require('express');

const authRoutes = require('./auth/auth.routes');
const { requireAuth } = require('./auth/authMiddleware');
const solicitudesRoutes = require('./ms-solicitudes-credito/routes');
const contratosRoutes = require('./ms-contratos-adquisicion/routes');
const pagosRoutes = require('./ms-pagos-opciones/routes');
const adminRoutes = require('./routes/admin.routes');

const { registerContratosSubscribers } = require('./ms-contratos-adquisicion/subscribers');
const { registerNotificationSubscribers } = require('./ms-notificaciones/subscribers');

function createApp() {
  // Registra los "Lambdas" que escuchan el bus EventBridge (no son endpoints REST).
  registerContratosSubscribers();
  registerNotificationSubscribers();

  const app = express();
  app.use(express.json());

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // Capa de Identidad y API: login es público, el resto exige el Token JWT (Cognito).
  app.use(authRoutes);
  app.use(requireAuth);

  app.use(solicitudesRoutes);
  app.use(contratosRoutes);
  app.use(pagosRoutes);
  app.use(adminRoutes);

  return app;
}

module.exports = { createApp };
