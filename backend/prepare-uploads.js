const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'frontend', 'public', 'uploads');
const targetDir = path.join(__dirname, 'public', 'uploads');

if (!fs.existsSync(sourceDir)) {
  console.warn(`Frontend uploads directory not found: ${sourceDir}`);
} else {
  fs.mkdirSync(targetDir, { recursive: true });

  for (const fileName of fs.readdirSync(sourceDir)) {
    const sourcePath = path.join(sourceDir, fileName);
    if (!fs.statSync(sourcePath).isFile()) continue;

    const targetPath = path.join(targetDir, fileName);
    if (!fs.existsSync(targetPath)) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}
