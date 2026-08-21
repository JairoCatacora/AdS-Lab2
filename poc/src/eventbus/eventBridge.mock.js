const crypto = require('crypto');

// Simula Amazon EventBridge (bus 'lease-events'): pub/sub síncrono en memoria.
const subscribers = {}; // eventName -> [handler]
const publishedLog = [];

function subscribe(eventName, handler) {
  if (!subscribers[eventName]) subscribers[eventName] = [];
  subscribers[eventName].push(handler);
}

function subscribeAll(handler) {
  subscribe('*', handler);
}

async function publish(eventName, detail) {
  const event = {
    id: crypto.randomUUID(),
    source: 'lease-events',
    eventName,
    detail,
    timestamp: new Date().toISOString(),
  };
  publishedLog.push(event);

  const handlers = [...(subscribers[eventName] || []), ...(subscribers['*'] || [])];
  for (const handler of handlers) {
    try {
      await handler(event);
    } catch (err) {
      console.error(`[EventBridge] Falló un handler para "${eventName}":`, err.message);
    }
  }
  return event;
}

function getPublishedEvents() {
  return publishedLog;
}

module.exports = { subscribe, subscribeAll, publish, getPublishedEvents };
