const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const ctx=vm.createContext({memoriaANPD:{assess:(s,id,c)=>({id,...c}),sort:(a,b)=>a.due-b.due,schedule:()=>({})},console})
const load=f=>vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
load('portugues-dados.js');load('etica-dados.js');load('protecao-dados.js')
const pb=vm.runInContext('aulasPB',ctx),et=vm.runInContext('aulasET',ctx)
assert.deepEqual(Array.from(pb,r=>r.id),['pb1.1','pb1.2','pb2.1','pb2.2','pb2.3','pb2.4','pb2.5','pb2.6','pb2.7','pb2.8','pb2.9','pb2.10','pb2.11','pb2.12','pb3.1','pb3.2','pb3.3','pb3.4','pb3.5','pb3.6','pb3.7','pb3.8','pb3.9','pb3.10','pb3.11','pb3.12','pb4.1','pb4.2','pb4.3','pb5.1','pb5.2','pb5.3'])
assert.deepEqual(Array.from(et,r=>r.id),['et1','et1.1','et2','et2.1','et3','et3.1','et3.2'])
const texts=new Set()
for(const r of [...pb,...et]){
 assert.ok(r.titulo&&r.teoria&&r.exemplo&&r.dica&&r.fonte.startsWith('https://www.planalto.gov.br/'),r.id)
 assert.equal(r.mapa.length,3,r.id)
 assert.ok(!JSON.stringify(r).includes('undefined'),r.id)
 for(const [q,a,why] of r.questoes){assert.ok(q&&['C','E'].includes(a)&&why&&!texts.has(q),r.id);texts.add(q)}
}
assert.ok(pb.every(r=>r.dispositivo&&r.questoes.length===4))
assert.equal(pb.reduce((n,r)=>n+r.questoes.length,0),128)
assert.equal(et.reduce((n,r)=>n+r.questoes.length,0),50)
// Progresso salvo antes da ampliação: simulado de Ética com as 4 aulas antigas continua válido.
load('portugues.js');load('protecao.js')
const {cursoET,cursoPB}=vm.runInContext('({cursoET,cursoPB})',ctx)
const legacy=['et1.1/0','et2.1/0','et3.1/0','et3.2/0']
assert.ok(cursoET.valid({cards:{},items:{},runs:0,run:{ids:legacy,answers:['C']}}))
assert.ok(cursoET.valid({cards:{},items:{},runs:1,last:{ids:legacy,answers:['C','E','B','C']}}))
assert.ok(!cursoET.valid({cards:{},items:{},runs:0,run:{ids:['et1.1/0','et1.1/1'],answers:[]}}))
assert.ok(!cursoET.valid({cards:{},items:{},runs:0,run:{ids:['pb1.1/0'],answers:[]}}))
assert.ok(cursoPB.valid({cards:{},items:{},runs:0,run:{ids:['pb1.1/0'],answers:[]}}))
// Simulado salvo na 10.1, com as 16 aulas antigas, continua válido após completar os 32 subitens.
const legacyPB=['pb1.1','pb1.2','pb2.1','pb2.2','pb2.3','pb2.4','pb2.5','pb2.6','pb2.9','pb2.11','pb2.12','pb3.4','pb3.9','pb4.2','pb5.1','pb5.2'].map(id=>id+'/0')
assert.ok(cursoPB.valid({cards:{},items:{},runs:1,last:{ids:legacyPB,answers:legacyPB.map(()=>'C')}}))
assert.equal(cursoPB.agenda({},Date.now()).next,'pb1.1')
assert.equal(cursoET.agenda({parts84:{'et1.1':true},coverage83:{et1:true}},Date.now()).studied,2)
console.log('Proteção de Dados e Ética validadas · '+pb.length+' aulas/128 itens e '+et.length+' aulas/50 itens, simulados legados de Ética e Proteção preservados.')
