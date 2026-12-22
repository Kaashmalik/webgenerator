// Looks for credentials in every file Git tracks or would add. Prints the place, never the value.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const patterns = {
  'private key': /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  'JSON web token': /\beyJ[\w-]{15,}\.[\w-]{15,}\.[\w-]{10,}/,
  'Supabase key': /\bsb_secret_[\w-]{16,}/,
  'GitHub token': /\bgh[pousr]_[A-Za-z0-9]{30,}/,
  'AWS key': /\bAKIA[0-9A-Z]{16}\b/,
  'API key': /\b(?:sk|rk)[-_](?:live|proj|ant)[-_][\w-]{16,}/,
  'assigned secret': /(?:secret|service_role|api_?key|password|token)["']?\s*[:=]\s*["'][^"'\s]{20,}["']/i,
};
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter((file) => file && !/\.(jpg|png|avif|woff2)$|pnpm-lock/.test(file));
const found = [];
for (const file of files) {
  if (/(^|\/)\.env(?!\.example)/.test(file)) found.push(`${file}: environment file`);
  const text = await readFile(file, 'utf8').catch(() => '');
  for (const [name, pattern] of Object.entries(patterns)) if (pattern.test(text)) found.push(`${file}: possible ${name}`);
}
if (found.length) {
  console.error(found.join('\n'));
  process.exit(1);
}
console.log(`No secrets found in ${files.length} files.`);
