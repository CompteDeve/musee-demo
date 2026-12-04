import re,sys
G,D=sys.argv[1],sys.argv[2]
html=open(G+'/index.html',encoding='utf-8').read()
m=re.search(r'<div id="wrap">.*?</main>\s*</div>',html,re.S); assert m
markup=m.group(0).replace('src="pingu.png"','src="/game/pingu.png"')
open(D+'/src/pingu/markup.js','w',encoding='utf-8').write("// Le niveau du jeu « Pingu · KPS » (copié tel quel depuis game/index.html, généré par scripts/pingu_gen.py)\nexport default "+repr(markup).replace('\\n','\\n')+";\n" if False else "// Le niveau du jeu « Pingu · KPS », copié tel quel depuis game/index.html (généré par scripts/pingu_gen.py)\nexport default String.raw`"+markup.replace('`','\\`').replace('${','\\${')+"`;\n")
css=re.sub(r'/\*.*?\*/','',open(G+'/game.css',encoding='utf-8').read(),flags=re.S)
P='.pingu-host'
def scope_sel(sel):
  out=[]
  for s in sel.split(','):
    s=s.strip()
    if not s: continue
    if s in ('html','body'): out.append(P); continue
    if s=='*': out.append(P+' *'); continue
    out.append(P+' '+s)
  return ','.join(dict.fromkeys(out))
def scope(block):
  res='';i=0
  while i<len(block):
    j=block.find('{',i)
    if j<0: res+=block[i:]; break
    head=block[i:j]; 
    # trouve l'accolade fermante correspondante
    depth=1;k=j+1
    while depth:
      if block[k]=='{': depth+=1
      elif block[k]=='}': depth-=1
      k+=1
    body=block[j+1:k-1]; h=head.strip()
    if h.startswith('@media') or h.startswith('@supports'): res+=head+'{'+scope(body)+'}'
    elif h.startswith('@'): res+=head+'{'+body+'}'
    else:
      lead=head[:len(head)-len(head.lstrip())]
      res+=lead+scope_sel(h)+'{'+body+'}'
    i=k
  return res
out=scope(css).replace('url(pingu.png)','url(/game/pingu.png)')   # l'image de Pingu reste dans public/game/
# le jeu n'occupe plus toute la fenêtre : il remplit son cadre dans la page
out=out.replace(P+' #wrap{position:fixed;',P+' #wrap{position:absolute;')
assert P+' #wrap{position:absolute;' in out
out=out.replace(P+'{margin:0;height:100%;background:#000;overflow:hidden;',P+'{margin:0;height:100%;background:#000;overflow:hidden;position:relative;')
RESET=P+" *:not(svg,svg *),"+P+" *:not(svg,svg *)::before,"+P+" *:not(svg,svg *)::after{all:revert}\n"   # les dessins SVG (images des cartes) gardent leurs formes et couleurs   # on efface les styles du musée (Tailwind, boutons…) : le jeu retrouve son apparence d'origine
open(D+'/src/pingu/pingu.css','w',encoding='utf-8').write("/* Styles du jeu « Pingu · KPS » (game.css), limités au cadre du jeu dans la page (généré par scripts/pingu_gen.py) */\n"+RESET+out)
print(len(markup),len(out))
