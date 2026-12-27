// A revisão acompanha exatamente os arquivos de interface alterados.
const {execFileSync}=require('node:child_process')
const {createHash}=require('node:crypto')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024})
const path='.github/revisao-ux.json'
const isUI=name=>!/^(\.github\/|scripts\/|docs\/)/.test(name)&&/\.(html?|css|[cm]?jsx?|tsx?|webmanifest|json|svg|png|webp|jpe?g|ico|woff2?)$/i.test(name)
function fingerprint(base,tip){
 const files=git('diff','--no-renames','--name-only','-z',base,tip,'--').split('\0').filter(isUI).sort()
 if(!files.length)return null
 const hash=createHash('sha256')
 for(const ref of [base,tip]){
  const list=git('ls-tree','-r','-z',ref).split('\0').filter(line=>files.includes(line.slice(line.indexOf('\t')+1)))
  hash.update(JSON.stringify(list))
 }
 return {files,revision:hash.digest('hex')}
}
function verify(report,revision){
 if(report?.perfil!=='ux-anpd'||report.revisao!==revision)throw Error('Avaliação de UX ausente ou desatualizada')
 for(const key of ['obstaculo','proposta','jornada','evidencias','limitacoes']){
  const v=report[key]
  if(typeof v!=='string'||v.trim().length<15||/^(TODO|PREENCHER|EXEMPLO|TBD)\b/i.test(v.trim()))throw Error('Complete o parecer de UX em '+key)
 }
 if(report.parecer!=='aprovado'||!Array.isArray(report.bloqueios)||report.bloqueios.length)throw Error('UX pendente ou com bloqueios')
}
function check(base,tip){
 const result=fingerprint(base,tip)
 if(!result)return console.log('UX · sem alterações de interface')
 console.log('UX ·',result.files.join(', '),result.revision)
 if(!git('diff','--name-only',base,tip,'--',path).trim()||!git('ls-tree',tip,'--',path).trim())throw Error('Inclua a avaliação de ux-anpd em '+path)
 verify(JSON.parse(git('show',tip+':'+path)),result.revision)
 console.log('UX · parecer conferido para esta alteração')
}
if(require.main===module){
 const base=process.argv[2]||'origin/main',tip=process.argv[3]||'HEAD'
 for(const ref of [base,tip])if(!/^[a-zA-Z0-9][a-zA-Z0-9._/-]*$/.test(ref))throw Error('Referência inválida')
 console.log(JSON.stringify(fingerprint(base,tip),null,2))
}
module.exports={check,verify,isUI,fingerprint}
