// Simula el patrón Fan-Out: cola SQS 'lease-notifications-queue' + DLQ para mensajes fallidos.
const queue = [];
const dlq = [];

function sendMessage(message) {
  queue.push(message);
  return { messageId: message.id };
}

function drain(handler) {
  while (queue.length > 0) {
    const message = queue.shift();
    try {
      handler(message);
    } catch (err) {
      console.error('[SQS] Falla procesando mensaje, enviando a DLQ:', err.message);
      dlq.push({ ...message, error: err.message });
    }
  }
}

module.exports = {
  sendMessage,
  drain,
  getDLQ: () => dlq,
  getQueueSnapshot: () => [...queue],
};
