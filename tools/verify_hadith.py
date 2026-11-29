import json,re,sys,difflib,math,collections
E=sys.argv[1]; duas=json.load(open(sys.argv[2]))
def norm(s):
    s=re.sub(r'[ً-ٰٟۖ-ۭـ]','',s)
    s=re.sub('[أإآٱ]','ا',s); s=s.replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي').replace('ء','')
    return re.sub(r'[^ء-ي ]',' ',s)
books={'bukhari':r"Bukh",'muslim':r"Muslim",'abudawud':r"Ab[īi] D[āa]w",'tirmidhi':r"Tirmidh",'ibnmajah':r"Ibn M[āa]jah",'nasai':r"Nas[āa]'[īi] \d|Nas[āa]'[īi] (?=\d)",'malik':r"M[āa]lik"}
H={};IDX={}
for b in books:
    d=json.load(open(f'{E}/ara-{b}.min.json'))['hadiths']
    m=collections.defaultdict(list)
    for h in d:
        key=int(float(h.get('arabicnumber') or 0)) if b=='muslim' else int(float(h['hadithnumber']))
        m[key].append(norm(h['text']))
    H[b]=m
def cov(mine,ref):
    a=mine.split(); r=ref.split()
    if not a: return 1
    if ''.join(a) in ''.join(r): return 1.0
    sm=difflib.SequenceMatcher(None,a,r,autojunk=False)
    return sum(x.size for x in sm.get_matching_blocks())/len(a)
def search(b,mine):
    words=set(w for w in mine.split() if len(w)>2)
    best=(0,None)
    for k,txts in H[b].items():
        for t in txts:
            tw=set(t.split()); s=len(words&tw)/max(1,len(words))
            if s>best[0]: best=(s,k)
    return best
rows=[]
for d in duas:
    if d['src'].startswith("Qur'an"): continue
    mine=norm(re.sub(r'\(.*?\)','',d['ar']))
    refs=[]
    for b,pat in books.items():
        for m in re.finditer('('+pat+r')[^;\d]*?(\d+)',d['src']):
            refs.append((b,int(m.group(2))))
    if not refs: rows.append((d['id'],'NO-CHECKABLE-REF',d['src'],None)); continue
    best=0;bestref=None
    for b,n in refs:
        for t in H[b].get(n,[]):
            c=cov(mine,t)
            if c>best: best,bestref=c,(b,n)
    status='OK' if best>=0.9 else ('PARTIAL' if best>=0.7 else 'CHECK')
    sugg=''
    if status!='OK':
        for b,_ in refs[:1]:
            s,k=search(b,mine); sugg=f'best-in-{b}:{k}({s:.2f})'
            if k:
                c=max(cov(mine,t) for t in H[b][k]); sugg+=f' cov={c:.2f}'
    rows.append((d['id'],status,f'{best:.2f}',d['src'],sugg))
c=collections.Counter(r[1] for r in rows); print(c)
for r in rows:
    if r[1]!='OK': print(r)
