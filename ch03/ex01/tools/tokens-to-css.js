// node tools/tokens-to-css.js design-tokens.json > src/styles/tokens.css
const fs = require('fs');
const path = require('path');
const file = process.argv[2] || './src/design-tokens.json';
const tokens = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
function flatten(obj, prefix = ''){
  return Object.entries(obj).flatMap(([k,v]) => {
    const name = prefix ? `${prefix}-${k}` : k;
    if(typeof v === 'object' && !Array.isArray(v)){
      return flatten(v, name);
    }
    return [`--${name}: ${v};`];
  });
}
const root = flatten(tokens).filter(line => !line.startsWith('--dark-'));
const dark = flatten(tokens.dark || {}, 'dark');
console.log(':root {');
root.forEach(l => console.log('  ' + l));
console.log('}');
console.log('');
console.log('[data-theme="dark"] {');
dark.forEach(l => console.log('  ' + l.replace('--dark-', '--')));
console.log('}');
