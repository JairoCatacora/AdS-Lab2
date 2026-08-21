const eventBridge = require('../eventbus/eventBridge.mock');
const { generarOrdenCompra } = require('./handlers/generarOrdenCompra');

function registerContratosSubscribers() {
  eventBridge.subscribe('FinanciamientoAprobado', generarOrdenCompra);
}

module.exports = { registerContratosSubscribers };
