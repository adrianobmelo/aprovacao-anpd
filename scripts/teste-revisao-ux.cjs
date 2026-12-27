const assert=require('node:assert/strict')
const {check,verify,isUI,fingerprint}=require('./revisao-ux.cjs')
const fs=require('node:fs'),os=require('node:os')
const {execFileSync}=require('node:child_process')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const old=process.cwd(),dir=fs.mkdtempSync(os.tmpdir()+'/anpd-ux-')
try{
 process.chdir(dir)
 git('init','-q')
 const commit=()=>{
  git('add','.')
  git('-c','user.name=Teste','-c','user.email=teste@example.invalid','-c','commit.gpgsign=false','commit','-qm','teste')
  return git('rev-parse','HEAD')
 }
 fs.writeFileSync('README.md','início')
 const base=commit()
 fs.writeFileSync('README.md','documentação')
 check(base,commit())
 fs.writeFileSync('index.html','tela A')
 assert.throws(()=>check(base,commit()),/Inclua/)
 const report={perfil:'ux-anpd',parecer:'aprovado',bloqueios:[],revisao:fingerprint(base,'HEAD').revision}
 assert.throws(()=>verify(report,report.revisao),/obstaculo/)
 for(const k of ['obstaculo','proposta','jornada','evidencias','limitacoes'])report[k]='Texto fictício para testar '+k
 assert.throws(()=>verify({...report,bloqueios:['corte']},report.revisao),/bloqueios/)
 assert.throws(()=>verify({...report,parecer:'pendente'},report.revisao),/pendente/)
 fs.mkdirSync('.github')
 fs.writeFileSync('.github/revisao-ux.json',JSON.stringify(report))
 check(base,commit())
 fs.writeFileSync('index.html','tela B')
 assert.throws(()=>check(base,commit()),/desatualizada/)
 for(const f of ['curso-adm.js','ux.css','icon.png','assets/a.svg','eca.html','sw.js'])assert.ok(isUI(f))
 console.log('OK · aprovação, ausência, pendência, bloqueios e mudança posterior')
}finally{
 process.chdir(old)
 fs.rmSync(dir,{recursive:true,force:true})
}
