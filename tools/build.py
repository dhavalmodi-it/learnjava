import glob,json,re,subprocess,os,tempfile,sys
from concurrent.futures import ThreadPoolExecutor
chapters=[];errs=[]
for f in sorted(glob.glob('content/*.txt')):
    lines=open(f).read().split('\n');les=None;step=None;i=0
    while i<len(lines):
        s=lines[i]
        if s.startswith('=chapter '): chapters.append({'name':s[9:],'lessons':[]})
        elif s.startswith('=lesson '):
            a=[x.strip() for x in s[8:].split(' | ')]
            les={'id':a[0],'title':a[1],'summary':a[2],'nodes':[],'steps':[],'quiz':None};chapters[-1]['lessons'].append(les);step=None
        elif s.startswith('```java'):
            j=lines.index('```',i+1);les['code']='\n'.join(lines[i+1:j]);i=j;step=None
        elif s.startswith('? '): les['quiz']={'q':s[2:],'o':[],'why':''};step=None
        elif les and les['quiz'] and s.startswith(('* ','- ')): les['quiz']['o'].append([s[2:],s[0]=='*'])
        elif les and les['quiz'] and s.startswith('= '): les['quiz']['why']=s[2:]
        elif s.startswith('# '): step={'t':s[2:],'x':'','on':[],'link':[],'set':{},'note':{}};les['steps'].append(step)
        elif step is not None and s.startswith('on: '): step['on']=s[4:].split()
        elif step is not None and s.startswith('link: '):
            for p in s[6:].split(';'):
                a,_,lab=p.strip().partition(' ');x,y=a.split('>');step['link'].append([x,y,lab])
        elif step is not None and s.startswith(('set: ','note: ')):
            k,rest=s.split(': ',1)
            for p in rest.split('; '):
                n,v=p.split('=',1);step[k][n.strip()]=v
        elif step is not None and s.strip(): step['x']+=(' ' if step['x'] else '')+s
        elif les and s.strip() and not step:
            m=re.match(r'(\S+) (.+?) \| (.+) @(\d),(\d)$',s)
            if m: les['nodes'].append([m[1],m[2],m[3],int(m[4]),int(m[5])])
            else: errs.append(f+': '+s)
        i+=1
L=[l for c in chapters for l in c['lessons']]
for l in L:
    ids={n[0] for n in l['nodes']}
    for n in l['nodes']:
        if len(n[1])>22 or len(n[2])>24: errs.append(f"long {l['id']} {n[1]} / {n[2]}")
    for st in l['steps']:
        for r in st['on']+[v for k in st['link'] for v in k[:2]]+list(st['set'])+list(st['note']):
            if r not in ids: errs.append(f"{l['id']}: unknown {r}")
    if not l['quiz'] or len(l['quiz']['o'])!=3: errs.append(l['id']+' quiz')
def run(l):
    d=tempfile.mkdtemp();open(d+'/Main.java','w').write(l['code'])
    env={k:v for k,v in os.environ.items() if k not in('JAVA_TOOL_OPTIONS','_JAVA_OPTIONS')}
    c=subprocess.run(['javac','Main.java'],cwd=d,capture_output=True,text=True,env=env)
    if c.returncode: return l['id']+' compile: '+c.stderr
    r=subprocess.run(['java','-cp',d,'Main'],cwd=d,capture_output=True,text=True,timeout=60,env=env)
    if r.returncode: return l['id']+' run: '+r.stderr
    l['out']=r.stdout.rstrip()
    for v in (8,9,10,11,14,15,16,17,19,21):
        if subprocess.run(['javac','--release',str(v),'Main.java'],cwd=d,capture_output=True,env=env).returncode==0: l['min']=v;break
with ThreadPoolExecutor(4) as ex: errs+=[e for e in ex.map(run,L) if e]
print('lessons',len(L),'steps',sum(len(l['steps']) for l in L));print('\n'.join(errs) or 'ALL OK')
if '-v' in sys.argv:
    for l in L: print('##',l['id'],repr(l['out']))
open('data/lessons.js','w').write('window.LESSONS='+json.dumps(chapters,separators=(',',':'))+';\n')
for n,c in enumerate(chapters,1):
    for l in c['lessons']:
        d=f"examples/{n:02d}/{l['id']}";os.makedirs(d,exist_ok=True)
        open(d+'/Main.java','w').write(l['code']+'\n')
sys.exit(1 if errs else 0)
