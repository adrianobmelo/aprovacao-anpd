// Auditor jurídico local. Sinaliza referências do acervo para conferência humana.
const auditorANPD=(()=>{
 const status=x=>/^(vetado|revogado)$/i.test(x.row[1])?x.row[1]:/vetad[oa]|revogad[oa]/i.test(x.head||'')?'Conferir status':null
 function inspect(rows){
  return rows.map(x=>({id:x.id,title:x.row[1],flag:status(x)})).filter(x=>x.flag)
 }
 function panel(){
  const flags=inspect(shelf)
  return '<section class="legalAudit"><h2>Auditor Jurídico</h2><p>'+shelf.length+' registros no acervo · '+flags.length+' com indicação de status para conferir.</p><small>Verificação local dos marcadores do material. A atualização legislativa exige consulta à fonte oficial.</small>'+
   '<details><summary>Alertas do acervo</summary>'+(flags.length?flags.map(x=>'<p><b>Art. '+safe(x.id)+'</b> · '+safe(x.title)+' · '+safe(x.flag)+'</p>').join(''):'<p>Nenhum marcador identificado.</p>')+'</details>'+
   '<button onclick="page(6)">Consultar fontes na biblioteca</button></section>'
 }
 function notice(id){
  const x=recordOf(id),flag=x&&status(x)
  return flag?'<aside role="note"><b>Alerta jurídico · '+safe(flag)+'</b><p>Confira o dispositivo na fonte oficial antes de utilizá-lo como fundamento.</p></aside>':''
 }
 return {inspect,panel,notice}
})()
