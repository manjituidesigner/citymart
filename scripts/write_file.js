const fs = require('fs');
const path = require('path');
const target = process.argv[2];
const b64 = process.argv[3];
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, Buffer.from(b64, 'base64').toString('utf-8'));
console.log('Saved: ' + target);
