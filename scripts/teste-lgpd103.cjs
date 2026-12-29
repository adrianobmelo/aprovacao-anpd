const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
// Reforço LGPD 10.3: 47 itens ao final do banco (IDs 123 a 169), um por subitem específico.
const html=fs.readFileSync('index.html','utf8')
const start=html.indexOf('const reforcoLGPD=')
assert.ok(start>html.indexOf('mixed.forEach'),'reforço após o bloco interdisciplinar, sem deslocar IDs')
const reforco=vm.runInNewContext(html.slice(start+'const reforcoLGPD='.length,html.indexOf('\nreforcoLGPD.forEach',start)))
assert.equal(reforco.length,47)
const subs=reforco.map(([, ,why])=>why.match(/^(?:Subitem|Tópico) ([\d.]+)/)?.[1])
const esperado=[]
for(const [g,n] of [[1,7],[2,2],[3,5],[4,6],[5,8],[6,4],[7,3],[8,4],[9,6]])for(let i=1;i<=n;i++)esperado.push(g+'.'+i)
esperado.push('10','11')
assert.equal(subs.join(','),esperado.join(','))
assert.equal(new Set(reforco.map(r=>r[1])).size,47,'sem repetição interna')
for(const [k,q,why] of reforco)assert.ok(['C','E'].includes(k)&&q.length>30&&why.length>20)
const gab=reforco.reduce((a,[k])=>(a[k]++,a),{C:0,E:0})
assert.ok(Math.abs(gab.C-gab.E)<=1,'gabaritos balanceados '+JSON.stringify(gab))
// Sem repetição contra o banco anterior (inicial, aulas e interdisciplinares).
const antes=html.slice(0,start)
for(const [,q] of reforco)assert.ok(!antes.includes(q.slice(0,60)),'repetido: '+q.slice(0,60))
// Treino dedicado e estatística toleram os IDs novos.
assert.ok(html.includes('seq(47).map(x=>x+123)'))
assert.ok(html.includes("'LGPD · reforço'"))
assert.ok(html.includes('47 de reforço por subitem'))
console.log('LGPD 10.3 validada · 47 itens de reforço (45 subitens + menores + Enunciado 1/2023), gabaritos '+gab.C+'C/'+gab.E+'E, IDs 123 a 169.')
