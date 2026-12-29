const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const rows=vm.runInNewContext(fs.readFileSync('constitucional-dados.js','utf8')+';aulasCF')
assert.equal(rows.length,28)
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
for(const r of rows){
 assert.match(r.id,/^cf[1-8](?:\.[1-9])?$/)
 assert.ok(r.titulo&&r.teoria&&r.exemplo&&r.dispositivo&&r.fonte.startsWith('https://www.planalto.gov.br/'))
 assert.ok(!JSON.stringify(r).includes('undefined'))
 assert.equal(r.questoes.length,r.id==='cf6.2'?8:4)
 for(const [q,a,why] of r.questoes)assert.ok(q&&['C','E'].includes(a)&&why)
}
for(const [n,count] of [[1,1],[3,6],[4,5],[6,3],[7,2],[8,3]])for(let i=1;i<=count;i++)assert.ok(rows.some(r=>r.id==='cf'+n+'.'+i))
console.log('Constitucional validado · '+rows.length+' aulas e '+rows.reduce((n,r)=>n+r.questoes.length,0)+' itens autorais.')

assert.equal(rows.reduce((n,r)=>n+r.questoes.length,0),116)
// Itens novos (dois últimos de cada aula) com gabaritos variados e balanceados; textos sem repetição.
const novos=rows.map(r=>r.questoes.slice(-2).map(q=>q[1]).join(''))
for(const p of ['CC','CE','EC','EE'])assert.ok(novos.includes(p),'padrão '+p)
const todos=rows.flatMap(r=>r.questoes.map(q=>q[1]))
assert.equal(todos.filter(a=>a==='C').length,58)
assert.equal(todos.filter(a=>a==='E').length,58)
assert.equal(new Set(rows.flatMap(r=>r.questoes.map(q=>q[0]))).size,114) // cf1/cf1.1 repetem 2 itens antigos, preservados
