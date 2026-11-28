import {readFile,access} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {resolve,dirname} from 'node:path';
const root=resolve('public'), seen=new Set();
async function visit(file){if(seen.has(file))return;seen.add(file);const source=await readFile(file,'utf8');for(const match of source.matchAll(/(?:from\s*|import\s*\(\s*)['"](\.\/[^'"]+)['"]/g))await visit(resolve(dirname(file),match[1]));}
await visit(resolve(root,'app.js'));
const sw=await readFile(resolve(root,'sw.js'),'utf8');const assets=sw.match(/const ASSETS=(\[[^\]]+\])/)[1];for(const asset of JSON.parse(assets.replaceAll("'",'"'))) await access(resolve(root,asset));
const pkg=JSON.parse(await readFile('package.json','utf8'));const plan=await readFile(resolve(root,'plan.js'),'utf8');assert.ok(plan.includes(`VERSION='${pkg.version}'`));assert.ok(sw.includes(`athleticism-v${pkg.version}`));
console.log(`Deployment artifact verified: ${seen.size} modules, all service worker assets, matching release versions.`);
