const fs = require('fs');
const required = ['index.html', 'src/styles.css', 'src/app.js'];
const missing = required.filter((file) => !fs.existsSync(file));
if (missing.length) {
  console.error(`Missing required files: ${missing.join(', ')}`);
  process.exit(1);
}
const html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('src/app.js') || !html.includes('src/styles.css')) {
  console.error('index.html must reference the app script and stylesheet.');
  process.exit(1);
}
console.log('Static site validation passed.');
