const crypto = require('crypto');

// Simula Amazon SES: en vez de enviar un correo real, lo imprime en consola.
function sendEmail({ to, subject, body }) {
  console.log(`\n[SES MOCK] Enviando correo a ${to}`);
  console.log(`   Asunto: ${subject}`);
  console.log(`   Cuerpo: ${body}`);
  return { messageId: crypto.randomUUID(), status: 'ENVIADO' };
}

module.exports = { sendEmail };
