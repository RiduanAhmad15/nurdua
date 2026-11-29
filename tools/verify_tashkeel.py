import json,re,sys
q=json.load(open(sys.argv[1])); duas=json.load(open(sys.argv[2]))
V={(int(c),v['verse']):v['text'] for c,vs in q.items() for v in vs}
import unicodedata
def n(s):
    s=unicodedata.normalize('NFD',s)
    s=re.sub(r'[ۖ-ۭـٰ]','',s)  # drop waqf marks, tatweel, dagger alif
    s=re.sub('[أإآٱ]','ا',s); s=s.replace('ى','ي')
    s=s.replace('ْ','')  # sukun often implied
    s=re.sub(r'[^ء-يً-ّ]','',s)
    return s
bad=[]
for d in duas:
    m=re.search(r"^Qur'an (\d+):(\d+)(?:[–-](\d+))?",d['src'])
    if not m: continue
    c,a,b=int(m.group(1)),int(m.group(2)),int(m.group(3) or m.group(2))
    ref=n(''.join(V[(c,i)] for i in range(a,b+1))); mine=n(d['ar'])
    if mine in ref: continue
    import difflib
    sm=difflib.SequenceMatcher(None,ref,mine,autojunk=False)
    ops=sm.get_opcodes()
    diffs=[(t,ref[max(0,i1-6):i2+6],mine[max(0,j1-6):j2+6]) for t,i1,i2,j1,j2 in ops if t!='equal' and not (t=='delete' and (i1==0 or i2==len(ref) or j1==0 or j1==len(mine)))]
    bad.append((d['id'],d['src'],diffs[:6]))
for b in bad: print(b)
print(len(bad),'with vowel differences')
