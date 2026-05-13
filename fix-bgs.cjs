const fs = require('fs');
const path = require('path');

const dir = 'src/screens';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx')).map(f => path.join(dir, f));
let fixedCount = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  
  if (content.includes('flex flex-col flex-1 h-full bg-dark')) {
    content = content.replace('flex flex-col flex-1 h-full bg-dark', 'flex flex-col flex-1 h-full bg-transparent');
    fs.writeFileSync(file, content);
    fixedCount++;
  } else if (content.includes('flex flex-col flex-1 h-full overflow-hidden bg-dark')) {
    content = content.replace('flex flex-col flex-1 h-full overflow-hidden bg-dark', 'flex flex-col flex-1 h-full overflow-hidden bg-transparent');
    fs.writeFileSync(file, content);
    fixedCount++;
  }
}
console.log('Fixed:', fixedCount);
