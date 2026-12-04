// Full name: Majane [Mary Jane DG. Mamaril]
// IV-BSIT C | N3 | 2026-11-22
const fs = require('node:fs');
const path = require('node:path');
const folder = path.join(__dirname, 'files');
const [command, filename, ...words] = process.argv.slice(2);
const content = words.join(' ');
console.log('Majane [Mary Jane DG. Mamaril] | IV-BSIT C | N3');

function list() {
  const names = fs.readdirSync(folder);
  for (const name of names) {
    const full = path.join(folder, name);
    if (!fs.statSync(full).isFile()) continue;
    console.log('Full path:', full);
    console.log('Name:', path.basename(full));
    console.log('Extension:', path.extname(full));
    console.log('Contents:', fs.readFileSync(full, 'utf8'));
    console.log('---');
  }
}

try {
  fs.mkdirSync(folder, { recursive: true });
  if (command === 'list') {
    list();
  } else {
    if (!filename || /[\\/:*?"<>|]/.test(filename) || path.extname(filename) !== '.txt') throw new Error('Use a simple .txt filename.');
    const target = path.join(folder, filename);
    if (['create', 'update'].includes(command) && words.length === 0) throw new Error('Provide some text.');
    if (command === 'create') {
      fs.writeFileSync(target, content, { flag: 'wx' });
      console.log('New file saved.');
    } else if (command === 'read') {
      const text = fs.readFileSync(target, 'utf8');
      console.log('Contents:', text);
    } else if (command === 'update') {
      const oldText = fs.readFileSync(target, 'utf8');
      fs.writeFileSync(target, oldText + '\n' + content);
      console.log('Text appended by rewriting the combined content.');
    } else if (command === 'delete') {
      fs.unlinkSync(target);
      console.log('File removed.');
    } else {
      throw new Error('Command is not supported.');
    }

  }
} catch (error) {
  if (error.code === 'ENOENT') console.log('Error: File not found.');
  else if (error.code === 'EEXIST') console.log('Error: File already exists.');
  else console.log('Error:', error.message);
  process.exitCode = 1;
}
