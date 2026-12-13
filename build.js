// Rebuild index.html from src.html + core.js:  node build.js
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/src.html', 'utf8');
const core = fs.readFileSync(__dirname + '/core.js', 'utf8');
if (!src.includes('/*CORE*/')) throw new Error('src.html has no /*CORE*/ marker');
fs.writeFileSync(__dirname + '/index.html', src.replace('/*CORE*/', () => core));
console.log('index.html rebuilt');
