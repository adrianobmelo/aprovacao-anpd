const assert=require('node:assert/strict');
const data=require('../cobertura-dados.js');
const ui=require('../cobertura.js');
assert.equal(data.length,10);
assert.equal(new Set(data.map(d=>d.name)).size,data.length);
for(const d of data){
 assert.ok(d.evidence&&d.gap&&d.groups.length);
 d.groups.forEach((g,i)=>{assert.equal(g.id,i+1);assert.ok(g.title);assert.equal(new Set(g.subs).size,g.subs.length);g.subs.forEach(s=>assert.ok(s.startsWith(g.id+'.')))});
 assert.ok(ui.rows(data,d.name).includes(ui.esc(d.name)));
}
assert.ok(ui.rows(data,'Constitucional').includes('Controle de constitucionalidade'));
assert.ok(ui.rows(data,'all','inexistente123').includes('Nenhum item'));
assert.equal(ui.esc('<script>'),'&lt;script&gt;');
console.log('Matriz ANPD validada.');
