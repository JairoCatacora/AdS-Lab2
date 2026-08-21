const fs = require('fs');
const path = require('path');

// Simula Amazon S3 (bucket "lease-documents") escribiendo JSON a disco local.
const BASE_DIR = path.join(__dirname, '..', '..', 'storage', 's3');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function putObject(prefix, key, data) {
  const dir = path.join(BASE_DIR, prefix);
  ensureDir(dir);
  const filePath = path.join(dir, `${key}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return {
    bucket: 'lease-documents',
    key: `${prefix}/${key}.json`,
    url: `mock-s3://lease-documents/${prefix}/${key}.json`,
  };
}

function getObject(prefix, key) {
  const filePath = path.join(BASE_DIR, prefix, `${key}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

module.exports = { putObject, getObject };
