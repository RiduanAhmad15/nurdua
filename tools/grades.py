import json,re,collections
E='/home/claude/src-check/hadith-api/editions'
books={'abudawud':r"Ab[īi] D[āa]w",'tirmidhi':r"Tirmidh",'ibnmajah':r"Ibn M[āa]jah",'nasai':r"Nas[āa]'[īi] (?=\d)"}
G={}
for b in books:
    for h in json.load(open(f'{E}/ara-{b}.min.json'))['hadiths']:
        G[(b,int(float(h['hadithnumber'])))]=[g['name'].split()[0]+':'+g['grade'] for g in h.get('grades',[])]
for d in json.load(open('dist/data/duas.json')):
    for b,pat in books.items():
        for m in re.finditer('('+pat+r')[^;\d]*?(\d+)',d['src']):
            g=G.get((b,int(m.group(2))),[])
            al=[x for x in g if x.startswith('Al-Albani')]
            flag='WEAK' if any('aif' in x or 'Da' in x.split(':')[1] for x in al) else ''
            if flag or not al: print(d['id'],b,m.group(2),g,flag,'|',d['title'])
