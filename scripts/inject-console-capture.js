const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.join(__dirname, '../public/dashboard-console-capture.js'),
  'utf8'
);

const scriptTag = `<script>${scriptContent}</script>`;

function injectScript(filePath) {
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('dashboard-console-capture')) {
    console.log(`✓ Script already injected in ${filePath}`);
    return;
  }
  
  content = content.replace('</head>', `${scriptTag}</head>`);
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Injected console capture script into ${filePath}`);
}

const outDir = path.join(__dirname, '../.next/server/app');

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

console.log('Starting console capture script injection...');
walkDir(outDir);
console.log('Console capture script injection complete!');