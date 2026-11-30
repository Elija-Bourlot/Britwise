import json,os
d='.';os.makedirs(d+'/content',exist_ok=True);os.makedirs(d+'/data',exist_ok=True)
ids=['c123','c4','c56','extra','cult']
for l in ['pt','es','en']:
    c={}
    for i in ids:
        p=f'{d}/src/{l}_{i}.md'
        c[i]=open(p).read() if os.path.exists(p) else open(f'{d}/src/pt_{i}.md').read()
    open(f'{d}/content/{l}.js','w').write('window.CONTENT=window.CONTENT||{};window.CONTENT.'+l+'='+json.dumps(c,ensure_ascii=False)+';\n')
bank=json.load(open(d+'/src/bank_pt.json'))
tr={}
for l in ['es','en']:
    p=f'{d}/src/expl_{l}.json'
    tr[l]=json.load(open(p)) if os.path.exists(p) else {}
out=[]
for q in bank:
    e={'pt':q['e']}
    for l in ['es','en']:
        if str(q['id']) in tr[l]: e[l]=tr[l][str(q['id'])]
    out.append({'id':q['id'],'c':q['c'],'q':q['q'],'o':q['o'],'a':q['a'],'e':e})
open(d+'/data/questions.js','w').write('window.QUESTIONS='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(out),{l:len(tr[l]) for l in tr})
