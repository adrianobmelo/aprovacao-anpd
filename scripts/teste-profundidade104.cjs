const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
// 10.4 · Profundidade: Administrativo 3 itens/aula (5 em fiscalização/dosimetria),
// segundo item nos artigos densos de ECA Digital e Direito Digital, auditoria de Português.
const gab=rows=>rows.reduce((a,k)=>(a[k]++,a),{C:0,E:0})

// Administrativo: 64 unidades preservadas, 196 itens (69 básico, 127 específico).
const ctx=vm.createContext({console})
vm.runInContext(fs.readFileSync('administrativo95.js','utf8'),ctx)
const catalog=vm.runInContext('administrativo95.catalog',ctx)
assert.equal(catalog.size,64)
let basico=0,especifico=0;const padroes=[],textos=[]
for(const [id,row] of catalog){
 const n=1+(row.extra?.length||0)
 assert.equal(n,['ae8','ae9'].includes(id)?5:3,id)
 if(id.startsWith('ab'))basico+=n;else especifico+=n
 padroes.push((row.extra||[]).map(e=>e.key).join(''))
 textos.push(row.item,...(row.extra||[]).map(e=>e.item))
 for(const e of row.extra||[])assert.ok(['C','E'].includes(e.key)&&e.item.length>30&&e.why.length>20,id)
}
assert.equal(basico,69);assert.equal(especifico,127)
for(const p of ['CC','CE','EC','EE'])assert.ok(padroes.includes(p),'padrão '+p)
assert.equal(new Set(textos).size,textos.length,'sem repetição no Administrativo')
const admGab=gab([...catalog.values()].flatMap(r=>[r.key,...(r.extra||[]).map(e=>e.key)]))
assert.ok(Math.abs(admGab.C-admGab.E)<=8,'gabaritos Administrativo '+JSON.stringify(admGab))
// Aula exibe os itens novos; treino e mapa seguem com o item original por unidade.
const curso=fs.readFileSync('curso-adm.js','utf8')
assert.ok(curso.includes('panel(r,null,true)')&&curso.includes('196 itens autorais'))
assert.ok(fs.readFileSync('administrativo95.js','utf8').includes('if(full&&!run)'))
// Correções da revisão: ae7.1 restrito ao art. 84, VI, b; primeiro item rotulado 1 de N na aula.
assert.ok(catalog.get('ae7.1').extra[1].item.includes('art. 84, VI, b'),'ae7.1 deve citar a alínea b')
assert.ok(fs.readFileSync('administrativo95.js','utf8').includes("' 1 de '+(extraItems.length+1)"),'rótulo 1 de N')

// ECA Digital e Direito Digital: reforço ao final do banco, segundo item só nos artigos densos.
function material(html){
 const start=html.indexOf('const material=[')
 let i=start+'const material='.length,depth=0,inStr=false,esc=false
 for(;i<html.length;i++){const c=html[i]
  if(inStr){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')inStr=false}
  else if(c==='"')inStr=true
  else if(c==='[')depth++
  else if(c===']'){depth--;if(!depth)break}}
 return vm.runInNewContext(html.slice(start+'const material='.length,i+1))
}
function reforco(html,name){
 const start=html.indexOf('const '+name+'=')
 assert.ok(start>html.indexOf('const material=['),'reforço após o material, sem deslocar IDs')
 return vm.runInNewContext(html.slice(start+('const '+name+'=').length,html.indexOf('\nif(',start)))
}
function auditar(file,name,total,esperados,base){
 const html=fs.readFileSync(file,'utf8'),rows=material(html),novos=reforco(html,name)
 assert.equal(rows.length,total,file)
 assert.equal(novos.length,esperados,file)
 const denso=rows.map((r,j)=>{
  const body=r.length===5?r[0]:r[1]
  const inc=(body.match(/\n[IVX]+ -/g)||[]).length,par=(body.match(/§/g)||[]).length
  return body.length>=1000||inc+par>=6?j:-1}).filter(j=>j>=0)
 assert.equal(denso.length,esperados,'critério de densidade '+file)
 const antes=html.slice(0,html.indexOf('const '+name+'='))
 for(const [k,q,why] of novos){
  assert.ok(['C','E'].includes(k)&&q.length>30&&why.length>20)
  assert.ok(!antes.includes(q.slice(0,60)),'repetido: '+q.slice(0,60))
 }
 assert.equal(new Set(novos.map(r=>r[1])).size,novos.length,'sem repetição interna '+file)
 const todos=gab([...rows.map(r=>(r.length===5?r[3]:r[4])[0]),...novos.map(r=>r[0])])
 assert.ok(Math.abs(todos.C-todos.E)<=2,'gabaritos '+file+' '+JSON.stringify(todos))
 assert.ok(html.includes('seq('+esperados+').map(x=>x+'+base+')'),'treino dedicado '+file)
 assert.ok(html.includes('Reforço · artigos densos'),file)
 return todos
}
const ecaGab=auditar('eca.html','reforcoECA',95,39,95)
const digGab=auditar('digital.html','reforcoDigital',93,30,93)
const digitalHtml=fs.readFileSync('digital.html','utf8')
assert.ok(digitalHtml.includes('123 questões autorais (93 por artigo e 30 de reforço'),'catálogo Digital com 123 autorais')
assert.ok(!digitalHtml.includes('93 questões autorais'),'catálogo Digital sem contagem antiga')

// Português auditado: 21 aulas, 63 itens, 3 por aula, gabaritos equilibrados.
const pt=vm.runInNewContext(fs.readFileSync('portugues-dados.js','utf8')+';aulasPT')
assert.equal(pt.length,21)
assert.ok(pt.every(a=>a.questoes.length===3))
const ptGab=gab(pt.flatMap(a=>a.questoes.map(q=>q[1])))
assert.deepEqual(ptGab,{C:32,E:31})

// Backup aceita os IDs dos reforços; versão e cache renovados nas três páginas.
assert.ok(fs.readFileSync('etapa810.js','utf8').includes('id<[170,134,123][i]'))
for(const f of ['index.html','eca.html','digital.html'])
 assert.equal((fs.readFileSync(f,'utf8').match(/Versão 10\.4/g)||[]).length,2,f)
assert.ok(fs.readFileSync('sw.js','utf8').includes("10.4-profundidade-adm-eca-digital-v1"))
console.log('Profundidade 10.4 validada · Administrativo 64 aulas/196 itens ('+admGab.C+'C/'+admGab.E+'), ECA 19/134 ('+ecaGab.C+'C/'+ecaGab.E+'), Digital 24/123+35 oficiais ('+digGab.C+'C/'+digGab.E+'), Português 21/63 auditado.')
