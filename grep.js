const fs = require('fs');
const file = process.argv[2];
const needle = process.argv[3];
const lines = fs.readFileSync(file, 'utf8').split('\n');
lines.forEach((l, i) => {
  if (l.toLowerCase().includes(needle.toLowerCase())) {
    console.log((i + 1) + ': ' + l.trim().slice(0, 300));
  }
});