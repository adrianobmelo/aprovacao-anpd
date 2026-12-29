const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const rows=vm.runInNewContext(fs.readFileSync('regulacao-dados.js','utf8')+';aulasRG')
assert.equal(rows.length,14)
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
for(let i=1;i<=14;i++)assert.ok(rows.some(r=>r.id==='rg'+i),'rg'+i)
for(const r of rows){
 assert.match(r.id,/^rg(?:[1-9]|1[0-4])$/)
 assert.ok(r.titulo&&r.teoria&&r.exemplo&&r.dica&&r.dispositivo&&r.fonte.startsWith('https://www.planalto.gov.br/'))
 assert.equal(r.mapa.length,3)
 assert.ok(!JSON.stringify(r).includes('undefined'))
 assert.ok(r.questoes.length>=4)
 for(const [q,a,why] of r.questoes)assert.ok(q&&['C','E'].includes(a)&&why)
}
console.log('Regulação validada · '+rows.length+' aulas e '+rows.reduce((n,r)=>n+r.questoes.length,0)+' itens autorais.')
