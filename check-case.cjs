const fs = require('fs'), path = require('path');

function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (/\.(js|jsx|ts|tsx)$/.test(p)) {
      const code = fs.readFileSync(p, 'utf8');
      const regex = /from\s+['"](\.[^'"]+)['"]/g;
      for (const m of code.matchAll(regex)) {
        const base = path.resolve(path.dirname(p), m[1]);
        const exts = ['', '.js', '.jsx', '.ts', '.tsx', '.mp3', '.wav', '.ogg', '.png', '.jpg', '.glb', '/index.js', '/index.jsx'];
        const found = exts.map(e => base + e).find(file => fs.existsSync(file));
        if (found) {
          const real = fs.realpathSync.native(found);
          if (real !== found) {
            console.log('MISMATCH in:', p);
            console.log('  Imported:', m[1]);
            console.log('  Actual:  ', path.basename(real), '\n');
          }
        }
      }
    }
  }
}

walk('src');
console.log('Scan complete!');
