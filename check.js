var fs = require('fs');
var s = fs.readFileSync('index.html', 'utf8');
var lines = s.split('\n');
lines.forEach(function(l, i){
  if (/grabbed|flashT/.test(l)) console.log((i+1) + ': ' + l.trim());
});
// syntax check the inline script
var m = s.match(/<script>([\s\S]*?)<\/script>/);
new Function(m[1]);
console.log('script parses OK');