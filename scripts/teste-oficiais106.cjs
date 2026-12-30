// 10.6 · 157 itens oficiais Cebraspe comentados, sem enunciado copiado e
// sem gravação no histórico/coordenador (consulta em memória).
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const root=path.join(__dirname,'..')
const oficiais=require('../oficiais106.js')
const dados=oficiais.dados
assert.equal(dados.length,157)
assert.deepEqual(oficiais.counts(),{
 'Português':25,'Ética pública':24,'Direito Constitucional':25,
 'Direito Administrativo':25,'Regulação':25,'LGPD':18,'Direito Digital':15
})
assert.equal(new Set(dados.map(x=>x.id)).size,157)
assert.equal(new Set(dados.map(x=>[x.disciplina,x.fonte,x.item].join('|'))).size,157,'item duplicado no acervo oficial')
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
 assert.ok(html.includes('Preparando Versão 10.7'),pagina+' marcador inicial')
 assert.ok(html.includes('Versão 10.7 · Instalação no iPad'),pagina+' marcador do rodapé')
 assert.ok(html.includes('<script src="./oficiais106.js"></script>'),pagina+' script oficiais106')
 assert.ok(html.includes('data-of106-entry')&&html.includes('oficiais106.open('),pagina+' entrada na tela inicial')
}
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8')
assert.ok(sw.includes("'10.7-")&&sw.includes("'oficiais106.js'"),'cache 10.7 com oficiais106.js offline')
assert.ok(fs.readFileSync(path.join(root,'portugues.js'),'utf8').includes('oficiais106.open(name'),'entrada nos cursos PT/Ética/CF/Regulação')
assert.ok(fs.readFileSync(path.join(root,'curso-adm.js'),'utf8').includes("oficiais106.open('Direito Administrativo'"),'entrada em Administrativo')
assert.ok(fs.readFileSync(path.join(root,'cebraspe.js'),'utf8').includes('oficiais106.entry('),'entrada no treino Cebraspe')
const cobertura=fs.readFileSync(path.join(root,'cobertura-dados.js'),'utf8')
for(const trecho of ['25 itens oficiais Cebraspe comentados','24 itens oficiais Cebraspe comentados','18 itens oficiais Cebraspe comentados','15 itens oficiais Cebraspe comentados novos'])
 assert.ok(cobertura.includes(trecho),'matriz sem: '+trecho)
console.log('Oficiais 10.6 validados: 157 itens, URLs de caderno corrigidas, sem gravação no histórico.')
