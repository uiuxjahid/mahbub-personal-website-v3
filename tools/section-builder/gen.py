"""Writes src/sections/*.tsx again: body/*.tsx + only the shared parts from helpers.tsx that each file uses.
Run from anywhere:  python3 tools/section-builder/gen.py            (all sections)
                    python3 tools/section-builder/gen.py Header     (one section)
Shorthand in the source: 24u = 24 design px at 1600 wide, ty-1..5 = the five heading sizes, num = Archivo numbers, [Y] light lime (main brand colour), [Y2] deep lime, [L] paper, [S] sand, [K] ink, [V] lavender, [B] sky."""
import re,glob,os,sys
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),''); OUT=os.path.join(G,'..','..','src','sections','')
src=open(G+'helpers.tsx',encoding='utf-8').read()
blocks={}
for part in re.split(r'^//# ',src,flags=re.M)[1:]:
    name,code=part.split('\n',1); blocks[name.strip()]=code.strip('\n')
HOOKS=['useState','useEffect','useLayoutEffect','useRef','useMemo','useCallback','Fragment']
TYPES=['ReactNode','RefObject','CSSProperties','PointerEvent','FormEvent','MouseEvent','FocusEvent']
def used(code,name): return re.search(r'(?<![\w$.\'"-])'+re.escape(name)+r'(?![\w$])',code) is not None
def units(s):
    def font(m):
        n=float(m.group(1)); lo=12 if n<=13 else 13 if n<=15 else 15 if n<=20 else 17 if n<=24 else 0
        v=f'{n*.0625:.4g}vw'
        return f'text-[max({lo}px,{v})]' if lo else f'text-[{v}]'
    s=re.sub(r'text-\[(\d+(?:\.\d+)?)u\]',font,s)
    s=re.sub(r'(?<![A-Za-z0-9.#])(-?\d+(?:\.\d+)?)u(?![A-Za-z0-9])',lambda m:f'{float(m.group(1))*.0625:.5g}vw',s)
    TY={'ty-1':'font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw]','ty-2':'font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)]','ty-3':'font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)]','ty-4':'font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)]','ty-5':'font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)]'}
    for k,v in TY.items(): s=re.sub(r'(?<![\w-])'+k+r'(?![\w-])',v,s)
    s=re.sub(r'(?<![\w-])ff-a(?![\w-])','font-medium tracking-[-0.03em]',s)
    s=re.sub(r"(?<=[\s\"'`])num(?=\s[a-z-]+\[|\s[a-z]+-|[\"'`])","font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%]",s)
    for k,v in (('Y','#E2FEC3'),('Y2','#C6F35B'),('L','#F6F4EF'),('S','#F0EEE7'),('K','#0A1612'),('V','#F1E9FE'),('V2','#D9C6FE'),('B','#A8DAFF'),('D','#182822'),('G','#6B6B6B')): s=s.replace(f'-[{k}]',f'-[{v}]')
    return s
only=sys.argv[1:]
for f in sorted(glob.glob(G+'body/*.tsx')):
    n=os.path.basename(f)
    if only and n[:-4] not in only: continue
    body=open(f,encoding='utf-8').read().strip('\n')
    m=re.match(r'/\*\*(.*?)\*/\n',body,re.S); head=m.group(1).strip() if m else n; body=body[m.end():] if m else body
    need=[];stack=[body]
    while stack:
        c=stack.pop()
        for b in blocks:
            if b not in need and used(c,b): need.append(b); stack.append(blocks[b])
    need=[b for b in blocks if b in need]
    consts=[b for b in need if blocks[b].lstrip().startswith(('const','//C'))]
    data=[b for b in need if b.isupper() or b.startswith('DATA_')]
    helpers='\n\n'.join(blocks[b] for b in need if b not in data)
    datas='\n\n'.join(blocks[b] for b in data)
    allc=body+helpers+datas
    imp=[h for h in HOOKS if used(allc,h)]; ty=[t for t in TYPES if used(allc,t)]
    lines=''
    if imp: lines+=f"import {{ {', '.join(imp)} }} from 'react';\n"
    if ty: lines+=f"import type {{ {', '.join(ty)} }} from 'react';\n"
    out=f"/**\n * {head}\n * 100% self-contained.\n * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).\n */\n{lines}\n{datas}\n\n{body}\n\n/* ------------------------------------------------------------------ */\n/* Section-local helpers — kept in this file so it is 100% self-contained */\n/* ------------------------------------------------------------------ */\n\n{helpers}\n"
    open(OUT+n,'w',encoding='utf-8').write(units(out))
print('ok',len(glob.glob(OUT+'*.tsx')))
