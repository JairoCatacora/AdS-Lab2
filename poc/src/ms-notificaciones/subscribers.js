const eventBridge = require('../eventbus/eventBridge.mock');
const sqs = require('../storage/sqs.mock');
const { notificar } = require('./handlers/notificarUsuario');

// Simula el Fan-Out: EventBridge -> SQS -> Lambda NotificarUsuario (con DLQ si falla).
function registerNotificationSubscribers() {
  eventBridge.subscribeAll((event) => {
    sqs.sendMessage(event);
    sqs.drain((message) => notificar(message));
  });
}

module.exports = { registerNotificationSubscribers };
