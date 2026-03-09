const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src/templates/elegant/components');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(templatesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/from '\.\.\/context/g, "from '../../../context");
  content = content.replace(/from '\.\.\/weddingConfig/g, "from '../../../weddingConfig");
  // Also fix imports like from './Something' which are fine, but what if there's any? No they are siblings.
  fs.writeFileSync(filePath, content);
}

const commonDir = path.join(__dirname, 'src/components/common');
const commonFiles = fs.readdirSync(commonDir).filter(f => f.endsWith('.tsx'));

for (const file of commonFiles) {
  const filePath = path.join(commonDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/from '\.\.\/context/g, "from '../../context");
  content = content.replace(/from '\.\.\/weddingConfig/g, "from '../../weddingConfig");
  fs.writeFileSync(filePath, content);
}
