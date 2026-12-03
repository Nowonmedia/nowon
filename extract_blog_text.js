const fs = require('fs');
const html = fs.readFileSync('scratch_blog.html', 'utf8');

// Extract all texts
const texts = [];
const regex = />([^<]+)</g;
let match;
while ((match = regex.exec(html)) !== null) {
  const str = match[1].trim();
  if (str && !str.startsWith('{') && !str.startsWith('function') && !str.startsWith('var ') && !str.includes('__framer')) {
    texts.push(str);
  }
}
console.log('--- ALL EXTRACTED TEXTS IN BLOG ---');
console.log([...new Set(texts)].join('\n'));
