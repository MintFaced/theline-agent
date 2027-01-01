// Copies the night's data from The Line into data/. Node 20 or later, nothing to install.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { gunzipSync } from 'node:zlib'
const FROM = process.env.FROM ?? 'https://assets.theline.wtf/search/public.json.gz', r = await fetch(FROM)
if (!r.ok) throw new Error(`The Line answered ${r.status}`)
let b = Buffer.from(await r.arrayBuffer()); if (b[0] === 0x1f && b[1] === 0x8b) b = gunzipSync(b)
const files = JSON.parse(b), about = JSON.parse(files['about.json']), names = Object.keys(files)
if (!names.every((n) => /^(works\/\d{4}\.jsonl|(artists|stories|collections)\.jsonl|about\.json)$/.test(n))) throw new Error('A file that shouldn’t be there')
if (about.artists < 700 || about.works < 20000) throw new Error('Too little came back, so the last copy stays') // a bad night shouldn't empty the repo
for (const n of names) { const p = join('data', n); await mkdir(dirname(p), { recursive: true }); await writeFile(p, files[n]) }
for (const f of await readdir('data/works').catch(() => [])) if (!names.includes(`works/${f}`)) await rm(join('data/works', f))
console.log(`${about.artists} artists, ${about.works} works, ${about.stories} stories, made ${about.made_at}`)
