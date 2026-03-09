import fs from 'fs';
import path from 'path';

const componentsDir = 'src/components';

function moveFiles(srcDir) {
  if (!fs.existsSync(srcDir)) return;
  const files = fs.readdirSync(srcDir);
  for (const file of files) {
    if (file.endsWith('.tsx')) {
      fs.renameSync(path.join(srcDir, file), path.join(componentsDir, file));
    }
  }
}

moveFiles('src/templates/elegant/components');
moveFiles('src/components/common');

const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));
for (const file of componentFiles) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/from '\.\.\/\.\.\/context/g, "from '../context");
  content = content.replace(/from '\.\.\/\.\.\/weddingConfig/g, "from '../weddingConfig");
  content = content.replace(/from '\.\.\/\.\.\/assets/g, "from '../assets");
  content = content.replace(/from "\.\.\/\.\.\/assets/g, "from \"../assets");
  content = content.replace(/from '\.\.\/\.\.\/\.\.\/vid\.mp4/g, "from '../vid.mp4");
  fs.writeFileSync(filePath, content);
}
