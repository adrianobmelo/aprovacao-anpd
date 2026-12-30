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
// 10.8 · 232 subitens + 27 tópicos sem subdivisão = 259 unidades; mapa com lg11 e ec2.7
const fs=require('node:fs');
let subs=0,semSub=0;
for(const d of data)for(const g of d.groups){subs+=g.subs.length;if(!g.subs.length)semSub++}
assert.deepEqual([subs,semSub,subs+semSub],[232,27,259]);
assert.ok(data.find(d=>d.name==='LGPD').groups.some(g=>g.id===11&&g.title==='Enunciado 1/2023'));
assert.ok(data.find(d=>d.name==='ECA Digital').groups.find(g=>g.id===2).subs.includes('2.7'));
const mentor=fs.readFileSync('mentor.js','utf8'),mapa=fs.readFileSync('etapa84.js','utf8');
assert.ok(mentor.includes('Dados de crianças e adolescentes|Enunciado ANPD 1/2023'),'syllabus lg11');
assert.ok(mapa.includes('"Participação e autonomia progressiva"]')&&mapa.includes('259 unidades'),'mapa ec2.7 e total 259');
console.log('Matriz ANPD validada · 259 unidades (lg11 e ec2.7 incluídos).');
