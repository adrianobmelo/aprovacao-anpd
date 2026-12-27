const sync90=(()=>{
 const a=copia810
 const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y)
 function compare(left,right){
  a.validate(right)
  return a.keys.filter(k=>right.data[k]!=null&&!same(left.data[k],right.data[k]))
 }
 function info(v){
  if(!v)return 'vazio'
  if(v.history)return v.history.length+' respostas e '+Object.values(v.done).filter(Boolean).length+' aulas'
  if(v.a)return v.a.filter(Boolean).length+' marcações'
  return v.done.length+' blocos'
 }
 etapasANPD.push(({box,previous})=>{
  const root=document.createElement('details')
  root.id='sync90';root.open=!!previous.querySelector('#sync90')?.open
  root.innerHTML='<summary>Sincronizar iPad e computador</summary><p>Gere o arquivo no aparelho de origem e guarde em pasta privada acessível aos dois. No destino, escolha sua cópia e compare os registros. A troca é manual. Cada seleção substitui o registro inteiro, inclusive anotações. Registros ausentes na origem não apagam o destino.</p><button>Gerar arquivo de troca</button><p><label>Arquivo do outro aparelho <input type="file" accept=".json,application/json"></label></p><p role="status"></p><div></div><p>Depois da conferência, exporte a nova cópia para levar ao primeiro aparelho. Feche as outras abas durante a troca.</p>'
  const out=root.querySelector('div'),msg=root.querySelector('[role=status]')
  root.querySelector('button').onclick=()=>{try{msg.textContent=a.exportAll()==='anpd-recovery-1'?'Arquivo de recuperação gerado; contém dados inválidos e não pode ser usado para sincronização.':'Arquivo de troca exportado.'}catch{msg.textContent='Falha ao exportar.'}}
  root.querySelector('input').onchange=async e=>{
   out.replaceChildren()
   try{
    const file=e.target.files[0];if(!file)return
    const remote=a.parse(await file.text()),local=a.snapshot(),rows=compare(local,remote)
    msg.textContent=new Date(remote.time).toLocaleString('pt-BR')+' · '+rows.length+' diferenças disponíveis.'
    for(const k of rows){
     const label=document.createElement('label'),el=document.createElement('input')
     label.style.display='block';label.style.padding='10px 0'
     el.type='checkbox';el.value=k
     label.append(el,document.createTextNode(' Usar arquivo para '+a.names[a.keys.indexOf(k)]+' · aqui '+info(local.data[k])+' / arquivo '+info(remote.data[k])))
     out.append(label)
    }
    if(!rows.length)return
    const apply=document.createElement('button')
    apply.textContent='Aplicar seleção'
    apply.onclick=()=>{
     try{
      const selected=[...out.querySelectorAll('input:checked')].map(n=>n.value)
      if(!selected.length){msg.textContent='Selecione um registro.';return}
      if(document.querySelector('#warn')){msg.textContent='Há progresso não salvo. Exporte uma cópia e resolva a falha de salvamento antes de sincronizar.';return}
      if(!same(a.snapshot().data,local.data)){msg.textContent='O progresso mudou. Selecione o arquivo novamente.';return}
      if(!confirm('Substituir os registros selecionados? A cópia anterior ficará em Backup completo.'))return
      a.apply(remote,selected);location.reload()
     }catch{msg.textContent='Confira o arquivo e o espaço livre.'}
    }
    out.append(apply)
   }catch{msg.textContent='Arquivo inválido ou incompatível.'}finally{e.target.value=''}
  }
  box.append(root)
 })
 return {compare}
})()
