// Build Nur Du'a:  node build.js   →  dist/  (deploy this folder)
const fs=require('fs'),path=require('path');
const VERSION='2.0.1', RELEASED='13 Dec 2026';
const CATS=['daily','solat','prophetic','quranic','special','majlis','niat','adab'];
delete require.cache[require.resolve('./src/data/reflections.js')];const REFL=require('./src/data/reflections.js');
const D=f=>path.join(__dirname,'src/data',f);
const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ﷺ/g,'').replace(/['’`]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);

// ---- du'as ----
const out=[],seen=new Set();
for(const k of CATS){
  delete require.cache[require.resolve(D(k+'.js'))];
  require(D(k+'.js')).forEach((e,i)=>{
    if(!Array.isArray(e)||e.length<8||e.length>11) throw new Error(`${k} #${i+1}: expected 8 to 11 fields`);
    const [sub,tags,title,ar,tr,en,ex,src,ctx,ms,dm]=e;
    for(const [n,v] of Object.entries({sub,title,ar,tr,en,ex,src})) if(!v||!String(v).trim()) throw new Error(`${k} #${i+1} (${title}): empty ${n}`);
    let id=slug(title)||k+'-'+(i+1); while(seen.has(id)) id+='-2'; seen.add(id);
    const grp=k==='prophetic'?(/^(Prophet |Pious:)/.test(sub)?'others':'muhammad'):'';
    out.push({id,cat:k,sub,grp,tags:String(tags).split(',').map(s=>s.trim()).filter(Boolean),title,ar,tr,en,ex,src,ctx:ctx||'',ms:ms||'',dm:dm||REFL[id]||''});
  });
}
const noDm=out.filter(d=>!d.dm).map(d=>d.id);if(noDm.length)console.warn('No deeper meaning for:',noDm.join(', '));
const unusedRefl=Object.keys(REFL).filter(k=>!out.find(d=>d.id===k));if(unusedRefl.length)console.warn('Unused reflections:',unusedRefl.join(', '));
const byTitle=t=>{const d=out.find(x=>x.title===t);if(!d) throw new Error(`No du'a titled "${t}"`);return d};

// ---- compilations (after-prayer wirid, congregational du'a) ----
delete require.cache[require.resolve(D('compilations.js'))];
const C=require(D('compilations.js')), comp={};
for(const [ck,c] of Object.entries(C)){
  comp[ck]={name:c.name,ar:c.ar,intro:c.intro,modes:{}};
  for(const [mk,m] of Object.entries(c.modes)){
    comp[ck].modes[mk]={label:m.label,time:m.time,desc:m.desc,steps:m.steps.map((s,i)=>{
      if(Array.isArray(s)){const [,title,count,note]=s;return {ref:byTitle(title).id,count:count||1,note:note||''};}
      for(const f of ['title','ar','tr','en','src']) if(!s[f]) throw new Error(`${ck}/${mk} step ${i+1}: missing ${f}`);
      return {title:s.title,ar:s.ar,tr:s.tr,en:s.en,src:s.src,count:s.count||1,note:s.note||''};
    })};
  }
}

// ---- popular (home shortcuts; labels in the names people search for) ----
const POPULAR=[
 ["Du'a Istikharah","Du'a Istikharah"],["Du'a Qunut","Du'a Qunut"],["Qunut Nazilah","Du'a Qunut Nazilah — for the oppressed"],
 ["Du'a Jenazah","Du'a Jenazah — forgive him and have mercy"],["Du'a Istisqa'","Du'a Istisqa' — beneficial, timely rain"],
 ["Du'a Iftar","Du'a Iftar (breaking the fast)"],["Laylatul Qadr","Du'a Laylatul Qadr"],["Rajab & Sha'ban","Du'a Rajab & Sha'ban"],
 ["Sayyidul Istighfar","Sayyid al-Istighfar — the master of forgiveness"],["Khatam al-Qur'an","Du'a Khatam al-Qur'an"],
 ["Ru'yah Hilal","Du'a Ru'yah Hilal (sighting the new moon)"],["Menyambut Ramadan","Du'a Menyambut Ramadan (welcoming Ramadan)"],
 ["Du'a Rabitah","Du'a Rabitah (bond of hearts)"],["Du'a Tawassul","Du'a Tawassul — through your good deeds"],
 ["Doa Selamat","Doa Selamat ringkas"],["Doa Tahlil","Doa Tahlil (for the deceased)"],["Doa Kamilin","Doa Kamilin (after Terawih)"],["Doa Witir","Doa selepas Witir"],["Niat Puasa","Niat puasa Ramadan (daily)"],["Niat Solat","Niat solat Subuh"],
 ["Masuk Masjid","Entering the mosque"],["Keluar Masjid","Leaving the mosque"],["Ziarah Kubur","Visiting the graves"],["Selepas Azan","After the adhan"]
].map(([label,t])=>({label,id:byTitle(t).id}));

// ---- legacy ids (v1.0/1.1 favourites & links keep working) ----
const legacy={};
try{const L=JSON.parse(fs.readFileSync(D('legacy-ids.json'),'utf8'));for(const [oid,t] of Object.entries(L)){const d=out.find(x=>x.title===t)||null;if(d)legacy[oid]=d.id;}}catch(e){}
// titles renamed in 1.2
const RENAMED={"Istikhara — seeking Allah's choice":"Du'a Istikharah","Qunut in Witr":"Du'a Qunut","You are Pardoning, You love to pardon":"Du'a Laylatul Qadr","Breaking the fast":"Du'a Iftar (breaking the fast)","Seeing the new crescent moon":"Du'a Ru'yah Hilal (sighting the new moon)","Janazah prayer: forgive him and have mercy":"Du'a Jenazah — forgive him and have mercy","Janazah: for our living and our dead":"Du'a Jenazah — for our living and our dead","Janazah of a child":"Du'a Jenazah for a child","Asking for rain":"Istisqa' — O Allah, send us rain"};
try{const L=JSON.parse(fs.readFileSync(D('legacy-ids.json'),'utf8'));for(const [oid,t] of Object.entries(L)){if(!legacy[oid]&&RENAMED[t])legacy[oid]=byTitle(RENAMED[t]).id;}}catch(e){}

// ---- write ----
const dist=path.join(__dirname,'dist');fs.mkdirSync(path.join(dist,'data'),{recursive:true});
fs.writeFileSync(path.join(dist,'data/duas.json'),JSON.stringify(out,null,1));
const payload={version:VERSION,released:RELEASED,duas:out,comp,popular:POPULAR,legacy};
const json=JSON.stringify(payload).replace(/</g,'\\u003c');
const html=fs.readFileSync(path.join(__dirname,'src/app.html'),'utf8').replace('/*__DATA__*/',()=>json);
fs.writeFileSync(path.join(dist,'index.html'),html);
for(const f of ['sw.js','manifest.webmanifest','icon.svg']) fs.copyFileSync(path.join(__dirname,'src',f),path.join(dist,f));
// stamp the app version into the offline cache name so phones drop old copies on update
fs.writeFileSync(path.join(dist,'sw.js'),fs.readFileSync(path.join(dist,'sw.js'),'utf8').replace(/const CACHE='nurdua-v[^']*';/,`const CACHE='nurdua-v${VERSION}';`));
const c={};out.forEach(d=>c[d.cat]=(c[d.cat]||0)+1);
console.log(`Nur Du'a ${VERSION}: ${out.length} du'as`,c,'| compilations',Object.fromEntries(Object.entries(comp).map(([k,v])=>[k,Object.fromEntries(Object.entries(v.modes).map(([m,x])=>[m,x.steps.length]))])),'| legacy ids',Object.keys(legacy).length);
