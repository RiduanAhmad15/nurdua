// Build Nur Du'a: node build.js  →  dist/ (deploy this folder)
const fs=require('fs'),path=require('path');
const CATS=['daily','afterprayer','prophetic','quranic','special'];
const out=[];
for(const k of CATS){
  delete require.cache[require.resolve('./src/data/'+k+'.js')];
  require('./src/data/'+k+'.js').forEach((e,i)=>{
    if(!Array.isArray(e)||e.length!==8) throw new Error(`${k} #${i+1}: expected 8 fields`);
    const [sub,tags,title,ar,tr,en,ex,src]=e;
    for(const [n,v] of Object.entries({sub,title,ar,tr,en,ex,src})) if(!v||!String(v).trim()) throw new Error(`${k} #${i+1} (${title}): empty ${n}`);
    out.push({id:`${k}-${String(i+1).padStart(3,'0')}`,cat:k,sub,tags:String(tags).split(',').map(s=>s.trim()).filter(Boolean),title,ar,tr,en,ex,src});
  });
}
const dist=path.join(__dirname,'dist');fs.mkdirSync(path.join(dist,'data'),{recursive:true});
fs.writeFileSync(path.join(dist,'data/duas.json'),JSON.stringify(out,null,1));
const json=JSON.stringify(out).replace(/</g,'\\u003c');
const html=fs.readFileSync(path.join(__dirname,'src/app.html'),'utf8').replace('/*__DATA__*/',()=>json);
fs.writeFileSync(path.join(dist,'index.html'),html);
for(const f of ['sw.js','manifest.webmanifest','icon.svg']) fs.copyFileSync(path.join(__dirname,'src',f),path.join(dist,f));
const c={};out.forEach(d=>c[d.cat]=(c[d.cat]||0)+1);
console.log(`Built ${out.length} du'as`,c);
