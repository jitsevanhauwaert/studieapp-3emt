import re,base64,os
h=open('index.html').read()
css=open('style.css').read()
h=h.replace('<link rel="stylesheet" href="style.css">','<meta name="claude:search" content="Oefenapp voor leerlingen elektromechanica met flashcards, meerkeuzevragen, invuloefeningen, koppel- en volgordeoefeningen, examentraining en een proeftoets per cursus. Cursussen over veiligheid en milieu en over werkzaamheden aan een huisinstallatie. Donkere kopbalk, kaarten op een lichte achtergrond.">\n<style>'+css+'</style>')
cache={}
def inl(m):
  s=open(m.group(1)).read()
  def img(mm):
    p=mm.group(1)
    if not os.path.exists(p): return p
    if p not in cache:
      mime='image/png' if p.endswith('png') else 'image/jpeg'
      cache[p]='data:%s;base64,%s'%(mime,base64.b64encode(open(p,'rb').read()).decode())
    return cache[p]
  return '<script>'+re.sub(r'(img/[\w./-]+\.(?:png|jpg))',img,s)+'</script>'
h=re.sub(r'<script src="([^"]+)"></script>',inl,h)
os.makedirs('dist',exist_ok=True); open('dist/index.html','w').write(h)
print(len(h)//1024,'KB', h.count('data:image'))
