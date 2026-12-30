// 10.9 · 219 itens oficiais Cebraspe comentados (163 da 10.8 + 56 novos,
// ids of106-164 a of106-219 sem renumerar; ECA Digital com lacuna
// registrada, 0 oficiais), sem enunciado copiado e
// sem gravação no histórico/coordenador (consulta em memória).
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const root=path.join(__dirname,'..')
const oficiais=require('../oficiais106.js')
const dados=oficiais.dados
assert.equal(dados.length,219)
assert.deepEqual(oficiais.counts(),{
 'Português':25,'Ética pública':29,'Regulação':25,'Direito Administrativo':33,
 'Proteção de dados básica':20,'Direito Constitucional':37,'LGPD':25,
 'ECA Digital':0,'Direito Digital':25
})
// Lacuna ECA: filtro conhecido com 0, sem cair para o total nem rotular autoral
assert.ok(oficiais.entry('ECA Digital').includes("oficiais106.open('ECA Digital')")&&oficiais.entry('ECA Digital').includes('lacuna'))
assert.ok(oficiais.entry('Proteção de Dados').includes('Proteção de dados básica (20)'))
assert.equal(oficiais.norm('Proteção de Dados (básica)'),'Proteção de dados básica')
// Os 6 novos: fonte+item conferidos em caderno/gabarito, gabarito C, sem duplicar LGPD específica
for(const [fonte,item] of [['FUB/UnB','30'],['PF · cargos','50'],['Telebras 2025 · Cargo 8','82'],['Funpresp-Exe 2024 · Cargo 4','86'],['ANM 2024 · Conhecimentos','35'],['ICMBio 2024 · Cargo 2','35']]){
 const x=dados.find(y=>y.fonte.includes(fonte)&&y.item===item)
 assert.ok(x&&x.disciplina==='Proteção de dados básica'&&x.gabarito==='C',fonte+' '+item)
}
// Lote 10.9 acrescentado ao final, sem renumerar: ids contíguos e gabaritos C/E
assert.deepEqual(dados.slice(163).map(x=>x.id),Array.from({length:56},(_,i)=>'of106-'+(164+i)))
assert.ok(dados.slice(163).every(x=>['C','E'].includes(x.gabarito)),'lote 10.9 só com gabarito C/E')
assert.equal(dados[162].id,'of106-163')
assert.equal(new Set(dados.map(x=>x.id)).size,219)
assert.equal(new Set(dados.map(x=>[x.disciplina,x.fonte,x.item].join('|'))).size,219,'item duplicado no acervo oficial')
assert.equal(new Set(dados.map(x=>[x.fonte,x.item].join('|'))).size,219,'mesmo item oficial em duas disciplinas')
for(const x of dados){
 for(const k of ['disciplina','subitem','tema','comentario','armadilha','fonte','data','item','gabarito','urlProva','urlGabarito'])
  assert.ok(typeof x[k]==='string'&&x[k].trim(),x.id+' campo vazio: '+k)
 assert.ok(['C','E','A','B','D'].includes(x.gabarito),x.id+' gabarito não normalizado: '+x.gabarito)
 assert.match(x.urlProva,/^https:\/\/cdn\.cebraspe\.org\.br\//,x.id+' urlProva fora do Cebraspe')
 assert.match(x.urlGabarito,/^https:\/\/cdn\.cebraspe\.org\.br\//,x.id+' urlGabarito fora do Cebraspe')
 assert.ok(!/Gab_Definitivo_|GAB_DEFINITIVO_/.test(x.urlProva),x.id+' urlProva aponta para gabarito')
 assert.notEqual(x.urlProva.split('#')[0],x.urlGabarito.split('#')[0],x.id+' prova e gabarito idênticos')
}
// Correções LGPD/Direito Digital: hash do gabarito trocado pela prova objetiva
const porFonteItem=(fonte,item)=>dados.find(x=>x.fonte.includes(fonte)&&x.item===item)
assert.ok(porFonteItem('Telebras 2025 · Cargo 8','79').urlProva.includes('E745E981210ACFFB4253484290CCDA28BDD29A946F7EAADA73A5B6899C2A2327.pdf#page=2'))
assert.ok(porFonteItem('Telebras 2025 · Cargo 5','53').urlProva.includes('2674085EC4BD06F038C4F781375511F5EE6A9836AE402A6DEBAB4969F1142A3E.pdf#page=1'))
assert.ok(porFonteItem('PC-MA','3').urlProva.includes('656D00BAE831C932D2309E85E6891E3D78938C176E115A3AFEEF23B66F3D607E.pdf#page=2'))
assert.ok(porFonteItem('PC-MA','2').urlProva.includes('656D00BAE831C932D2309E85E6891E3D78938C176E115A3AFEEF23B66F3D607E.pdf#page=1'))
assert.ok(porFonteItem('Funpresp-Exe 2024 · Cargo 6','96').urlProva.includes('/040_FUNPRESPEXE_006_01.PDF#page=2'))
// Dois itens de múltipla escolha (gabarito A) e Regulação normalizada C/E
assert.equal(dados.filter(x=>x.gabarito==='A').length,2)
assert.ok(dados.filter(x=>x.disciplina==='Regulação').every(x=>['C','E'].includes(x.gabarito)))
// Sem gravação paralela no histórico: só a sessão própria dos oficiais, nunca anpd-1, save() ou coordenador
const fonte=fs.readFileSync(path.join(root,'oficiais106.js'),'utf8')
assert.ok(!/anpd-1|coordenadorANPD|\bsave\s*\(/.test(fonte)&&fonte.includes('anpd-oficiais-sessao'),'oficiais106 só grava a própria sessão')
// Versão, cache e entradas por disciplina
for(const pagina of ['index.html','eca.html','digital.html']){
 const html=fs.readFileSync(path.join(root,pagina),'utf8')
 assert.ok(html.includes('Preparando Versão 10.9'),pagina+' marcador inicial')
 assert.ok(html.includes('Versão 10.9 · Instalação no iPad'),pagina+' marcador do rodapé')
 assert.ok(html.includes('Proteção de Dados (básica)</button>')&&html.includes('subjectsHint'),pagina+' seletor com rótulo básica e indicativo de rolagem')
 assert.ok(html.includes('<script src="./oficiais106.js"></script>'),pagina+' script oficiais106')
 assert.ok(html.includes('data-of106-entry')&&html.includes('oficiais106.open('),pagina+' entrada na tela inicial')
}
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8')
assert.ok(sw.includes("'10.9-")&&sw.includes("'oficiais106.js'"),'cache 10.9 com oficiais106.js offline')
// Home do ECA filtra ECA Digital (lacuna), não abre o acervo inteiro
const eca=fs.readFileSync(path.join(root,'eca.html'),'utf8')
assert.ok(eca.includes("oficiais106.open(\\'ECA Digital\\')")&&eca.includes('lacuna: sem item oficial ainda')&&!eca.includes('157 comentados'),'home ECA filtrada com lacuna')
assert.ok(fonte.includes('id="of106Reset"')&&fonte.includes('Lacuna registrada'),'oficiais: botão limpar e aviso de lacuna ECA')
assert.ok(fs.readFileSync(path.join(root,'portugues.js'),'utf8').includes('oficiais106.open(name'),'entrada nos cursos PT/Ética/CF/Regulação')
assert.ok(fs.readFileSync(path.join(root,'curso-adm.js'),'utf8').includes("oficiais106.open('Direito Administrativo'"),'entrada em Administrativo')
assert.ok(fs.readFileSync(path.join(root,'cebraspe.js'),'utf8').includes('oficiais106.entry('),'entrada no treino Cebraspe')
const vm=require('node:vm')
for(const pagina of ['index.html','eca.html','digital.html']){
 const html=fs.readFileSync(path.join(root,pagina),'utf8')
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1],{filename:pagina})
}
const cobertura=fs.readFileSync(path.join(root,'cobertura-dados.js'),'utf8')
for(const trecho of ['25 itens oficiais Cebraspe comentados','29 itens oficiais Cebraspe comentados','37 itens oficiais Cebraspe comentados','33 itens oficiais Cebraspe de Direito Administrativo comentados','20 itens oficiais Cebraspe comentados de Proteção de dados básica','lacuna registrada — nenhum item oficial Cebraspe de ECA Digital'])
 assert.ok(cobertura.includes(trecho),'matriz sem: '+trecho)
console.log('Oficiais 10.9 validados: 219 itens (56 novos, of106-164 a of106-219), ECA Digital com lacuna registrada, sem gravação no histórico.')
