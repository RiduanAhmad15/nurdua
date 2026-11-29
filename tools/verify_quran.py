import json,re,sys
q=json.load(open(sys.argv[1])); duas=json.load(open(sys.argv[2]))
V={(int(c),v['verse']):v['text'] for c,vs in q.items() for v in vs}
def norm(s):
    s=re.sub(r'[ً-ٰٟۖ-ۭـ]','',s)
    s=re.sub('[أإآٱ]','ا',s); s=s.replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي').replace('ء','')
    s=re.sub(r'[^ء-ي]','',s)
    return s
ok=bad=0
for d in duas:
    m=re.search(r"Qur'an (\d+):(\d+)(?:[–-](\d+))?",d['src'])
    if not m: continue
    c,a,b=int(m.group(1)),int(m.group(2)),int(m.group(3) or m.group(2))
    ref=norm(''.join(V[(c,i)] for i in range(a,b+1)))
    mine=norm(d['ar'])
    # allow multi-part separated by ۝ ; also leading "قل" etc. Check substring
    if mine in ref: ok+=1; continue
    # try pieces split by — (e.g. combos)
    parts=[norm(p) for p in re.split('[—]',d['ar']) if norm(p)]
    if all(p in ref for p in parts) and len(parts)>1: ok+=1; continue
    bad+=1
    # find first diverging index
    best=0
    for i in range(len(ref)):
        k=0
        while k<len(mine) and i+k<len(ref) and ref[i+k]==mine[k]: k+=1
        best=max(best,k)
    print('MISMATCH',d['id'],d['src'],'| matched prefix',best,'of',len(mine)); print('  mine:',mine[best-5:best+25]); 
print('ok',ok,'bad',bad)
