#!/usr/bin/env node

/**
 * This script is used to reset the project to a blank state.
 * It moves the existing src/ directory to src-example/ and creates a new blank src/ directory.
 */

const fs = require('fs');
const path = require('path');

const root = process.cwd();
const srcDir = path.join(root, 'src');
const newDir = path.join(root, 'src-example');

if (fs.existsSync(srcDir)) {
  if (fs.existsSync(newDir)) {
    console.log('src-example already exists. Please remove it first.');
    process.exit(1);
  }
  fs.renameSync(srcDir, newDir);
  console.log('Moved existing src/ to src-example/');
  fs.mkdirSync(srcDir, { recursive: true });
  fs.mkdirSync(path.join(srcDir, 'app'), { recursive: true });
  fs.writeFileSync(
    path.join(srcDir, 'app', 'index.jsx'),
    `import { Text, View } from 'react-native';\n\nexport default function Index() {\n  return (\n    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>\n      <Text>Reset complete.</Text>\n    </View>\n  );\n}\n`
  );
  console.log('Created fresh blank src/app/index.jsx');
} else {
  console.log('No src/ directory found to reset.');
}
