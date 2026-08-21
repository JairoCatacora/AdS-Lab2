// Simula las tablas DynamoDB del diagrama: "Solicitudes" y "CuotasYPagos".
const solicitudes = new Map();
const cuotasYPagos = new Map();

module.exports = {
  solicitudes: {
    put: (item) => solicitudes.set(item.id, item),
    get: (id) => solicitudes.get(id),
    update: (id, patch) => {
      const current = solicitudes.get(id);
      if (!current) return null;
      const updated = { ...current, ...patch };
      solicitudes.set(id, updated);
      return updated;
    },
    all: () => Array.from(solicitudes.values()),
  },
  cuotasYPagos: {
    put: (item) => cuotasYPagos.set(item.solicitudId, item),
    get: (solicitudId) => cuotasYPagos.get(solicitudId),
    update: (solicitudId, patch) => {
      const current = cuotasYPagos.get(solicitudId);
      if (!current) return null;
      const updated = { ...current, ...patch };
      cuotasYPagos.set(solicitudId, updated);
      return updated;
    },
  },
};
