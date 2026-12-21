import fs from 'node:fs';
if (!fs.existsSync('articles')) process.exit(0);
if (!fs.lstatSync('articles').isDirectory()) throw Error('Expected articles directory');
for (const file of fs.readdirSync('articles', {withFileTypes:true})) {
  if (!file.isFile() || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(file.name))
    throw Error('Use articles/lowercase-title.md');
  const bytes = fs.readFileSync('articles/' + file.name);
  const text = new TextDecoder('utf8', {fatal:true}).decode(bytes).replaceAll('\r\n','\n');
  if (bytes.length > 131072 || !/^# [^\n]{1,120}\n\n\s*\S/.test(text))
    throw Error(file.name + ' needs # Title, a blank line and a body (128 KiB maximum)');
  console.log('Checked ' + file.name);
}
