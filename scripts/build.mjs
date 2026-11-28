import { mkdir, cp, rm } from 'node:fs/promises';
await rm('public',{recursive:true,force:true});
await mkdir('public');
for(const file of ['index.html','style.css','app.js','plan.js','db.js','health.js','coach.js','sw.js','manifest.webmanifest','icons']) await cp(file,`public/${file}`,{recursive:true});
