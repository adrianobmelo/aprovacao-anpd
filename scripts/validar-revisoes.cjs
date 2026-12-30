// Gate de pareceres distintos para alterações de interface. Não autentica a identidade declarada.
const {execFileSync}=require('node:child_process')
const {createHash}=require('node:crypto')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024})
const [base,head]=process.argv.slice(2)
if(!base||!head)throw Error('Informe SHA base e candidato')
const files=git('diff','--no-renames','--name-only','-z',base,head).split('\0').filter(p=>/\.(html?|css|[cm]?jsx?|tsx?|webmanifest|json|svg|png|webp|jpe?g|ico|woff2?)$/i.test(p)&&!/^\.github\/revisoes-interface\.json$/.test(p)).sort()
if(!files.length){console.log('Pareceres de interface dispensados: nenhuma interface alterada.');process.exit(0)}
const h=createHash('sha256')
for(const ref of [base,head]){
 const tree=git('ls-tree','-r','-z',ref).split('\0').filter(line=>files.includes(line.slice(line.indexOf('\t')+1)))
 h.update(JSON.stringify(tree))
}
const expected=h.digest('hex')
const report=JSON.parse(git('show',head+':.github/revisoes-interface.json'))
if(report.base!==base||report.candidato!==head||report.fingerprint!==expected)throw Error('Pareceres não correspondem à base, ao candidato e à interface revisados')
const roles=['ux','ui','qa_visual'],reviewers=[]
for(const role of roles){
 const r=report.revisoes?.[role]
 if(!r||r.perfil!==({ux:'ux-anpd',ui:'ui-anpd',qa_visual:'qa-visual'})[role]||r.parecer!=='aprovado'||typeof r.revisor!=='string'||r.revisor.trim().length<2||typeof r.evidencias!=='string'||r.evidencias.trim().length<20||typeof r.limitacoes!=='string'||r.limitacoes.trim().length<15)throw Error('Parecer '+role+' ausente, incompleto ou não aprovado')
 reviewers.push(r.revisor.trim().toLowerCase())
}
if(new Set(reviewers).size!==reviewers.length)throw Error('Os três pareceres precisam declarar revisores distintos')
if(!Array.isArray(report.bloqueios)||report.bloqueios.length)throw Error('Há bloqueios de revisão visual')
console.log('Pareceres UX, UI e QA Visual aprovados para '+expected)
