const fs = require('fs');
const html = fs.readFileSync('assets/everything-live.html', 'utf8');
console.log('json refs:', [...new Set(html.match(/[\w\-\/.]+\.json/g) || [])].join(', '));
console.log('pr ids:', [...new Set(html.match(/pr[A-Za-z0-9]{6,10}/g) || [])].join(', '));
console.log('script srcs:', [...new Set(html.match(/src="[^"]+"/g) || [])].join(', '));
console.log('data attrs:', [...new Set(html.match(/data-[\w-]+="[^"]*"/g) || [])].slice(0, 20).join(', '));