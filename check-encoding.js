const fs = require('fs');
for (const f of ['index.html','css/style.css','js/main.js','js/projects.js','js/theme.js','README.md']) {
  const b = fs.readFileSync(f);
  let utf8 = true;
  try { new TextDecoder('utf-8', {fatal:true}).decode(b); } catch { utf8 = false; }
  console.log(`${f}: ${b.length} bytes, validUTF8=${utf8}, BOM=${b[0]===0xEF&&b[1]===0xBB&&b[2]===0xBF}`);
}
const html = fs.readFileSync('index.html','utf8');
for (const line of html.split(/\r?\n/)) if (line.includes('footer-social-placeholder')) console.log(JSON.stringify(line.trim()));
