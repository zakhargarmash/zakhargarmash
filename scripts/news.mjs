// Pulls the latest «Вести» (news) from zakhargarmash.com into README.md between the NEWS markers.
import {readFile, writeFile} from 'node:fs/promises';
const res = await fetch('https://zakhargarmash.com/api/posts');
if (!res.ok) throw new Error('posts API: ' + res.status);
const {posts = []} = await res.json();
const date = s => new Date(s).toISOString().slice(0, 10);
const clean = s => String(s || '').replace(/[\r\n|]+/g, ' ').trim();
const lines = posts.slice(0, 5).map(p => `- [${clean(p.title)}](https://zakhargarmash.com/news/${p.id}) · ${date(p.created_at)}`);
const block = lines.length ? lines.join('\n') : '_Nothing yet — check back soon._';
const readme = await readFile('README.md', 'utf8');
const next = readme.replace(/<!-- NEWS:START -->[\s\S]*<!-- NEWS:END -->/, `<!-- NEWS:START -->\n${block}\n<!-- NEWS:END -->`);
if (next !== readme) { await writeFile('README.md', next); console.log('README updated'); } else console.log('No changes');
