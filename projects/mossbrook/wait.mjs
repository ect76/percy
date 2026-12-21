const ms = Number(process.argv[2] || 60000);
await new Promise(r => setTimeout(r, ms));
console.log("waited", ms, "ms");