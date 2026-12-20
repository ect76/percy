const t = Date.now();
while (Date.now() < t + 10000) {}
console.log('waited 10s');