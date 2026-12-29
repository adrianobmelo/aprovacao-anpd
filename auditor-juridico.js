// Conferência textual offline de 25/12/2026. Índices na ordem LGPD, ECA e Direito Digital.
// Comparação do conteúdo normativo sem notas editoriais. Ressalvas e vetos em notes e notice.
// A soma de controle detecta edições locais, sem autenticar a fonte nem certificar vigência.
const auditorANPD=(()=>{
 const src={"G":"https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html","E":"https://www2.camara.leg.br/legin/fed/lei/2025/lei-15211-17-setembro-2025-797997-normaatualizada-pl.html","A":"https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12880-18-marco-2026-798813-publicacaooriginal-178481-pe.html","M":"https://www2.camara.leg.br/legin/fed/lei/2014/lei-12965-23-abril-2014-778630-normaatualizada-pl.html","R":"https://www2.camara.leg.br/legin/fed/decret/2016/decreto-8771-11-maio-2016-783094-normaatualizada-pe.html","V":"https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12976-20-maio-2026-799137-publicacaooriginal-179397-pe.html","C":"https://www2.camara.leg.br/legin/fed/lei/2002/lei-10406-10-janeiro-2002-432893-normaatualizada-pl.html","U":"https://www2.camara.leg.br/legin/fed/lei/1990/lei-8078-11-setembro-1990-365086-normaatualizada-pl.html","B":"https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm","P":"https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11419.htm","alt":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12975.htm"}
 const proof=[{"1":3805611736,"2":1592925895,"3":1350826409,"4":2672023737,"5":1699521627,"6":1429362844,"7":2060880089,"8":1891012928,"9":1468249664,"10":3100827723,"11":341559158,"12":1663091572,"13":1187871901,"14":1042141227,"15":1341773075,"16":1137154580,"17":103024982,"18":3420203275,"19":1874708569,"20":3021033891,"21":4147690040,"22":4127728705,"23":3904843505,"24":601750167,"25":4028035144,"26":3765119696,"27":4270221989,"28":2143289902,"29":937875108,"30":3580024074,"31":3872174311,"32":925899432,"33":2976119424,"34":3285346998,"35":64663133,"36":2648638653,"37":744147011,"38":1189293165,"39":3738478784,"40":1326564662,"41":15757520,"42":1417590573,"43":1391382619,"44":3211590619,"45":4092965094,"46":2820344670,"47":632170689,"48":2262144271,"49":412490091,"50":4225340026,"51":2839009402,"52":1276350762,"53":914865280,"54":766827045,"55":875832724,"56":1004915443,"57":1133998162,"58":1263080881,"59":1392163600,"60":1689728182,"61":1038499282,"62":1081280140,"63":462638898,"64":3342190486,"65":1463300338,"14-A":1550804657,"55-A":2871808051,"55-B":1037671025,"55-C":2607485832,"55-D":3773896309,"55-E":575381393,"55-F":3774643767,"55-G":3267895021,"55-H":1729545163,"55-I":1870433394,"55-J":2216438525,"55-K":3685058164,"55-L":3578828896,"55-M":595906421,"58-A":3339548460,"58-B":4105505510},{"L1":3654847899,"L2":1669182805,"L3":121574684,"L4":1965035126,"L5":413507737,"L6":1896620713,"L7":3681001489,"L8":714822911,"L9":192940909,"L10":158789943,"L11":1496969587,"L12":252588775,"L13":1052414988,"L14":3505284321,"L15":1222861228,"L16":3019022643,"L17":1748979388,"L18":1734207003,"L19":892980116,"L20":1231894282,"L21":2113951870,"L22":19800206,"L23":1544385141,"L24":3097219172,"L25":677973801,"L26":3303807326,"L27":1006674164,"L28":2709265540,"L29":835727411,"L30":1172714135,"L31":2389027421,"L32":814367133,"L33":1535919138,"L34":1027198637,"L37":3330388813,"L38":1026108020,"L39":3202939495,"L40":3547274837,"D1":4052452602,"D2":3871862691,"D3":2263517884,"D4":1919607379,"D5":3355813085,"D6":1137509336,"D7":1518964684,"D8":1772529126,"D9":630859013,"D10":1680773519,"D11":43570356,"D12":1696704820,"D13":2385780632,"D14":1024961309,"D15":1767281021,"D16":987337684,"D17":3758228216,"D18":1782344348,"D19":2054457923,"D20":1679282903,"D21":1340721927,"D22":3913837869,"D23":2316190875,"D24":3790455740,"D25":2819352999,"D26":2761345195,"D27":3180503931,"D28":1113118900,"D29":3617116111,"D30":138467852,"D31":575725782,"D32":4209599681,"D33":2627477772,"D34":1649429628,"D35":1844396690,"D36":848801307,"D37":1349587998,"D38":3190033053,"D39":147735712,"D40":2717922066,"D41":212242640,"D42":1032075680,"D43":1976232328,"D44":3190093473,"D45":2253575455,"D46":4122252535,"D47":1186166619,"D48":3591665890,"L35":599244489,"L36-A":2739250781,"L41-A":2194719149,"D49":1523815477,"D50":2917397303,"D51":1821294088,"D52":3091538246,"D53":483771181,"D54":927142469},{"M1":154929981,"M2":3851723691,"M3":265942828,"M4":241468475,"M5":3172255588,"M6":1664759175,"M8":4219628129,"M9":2523148242,"M10":1629684436,"M11":1152105559,"M12":3998093970,"M13":1517046960,"M14":2572255235,"M15":567220208,"M17":732174751,"M18":2213074814,"M19":2181052276,"M20":299623154,"M21":2489206017,"M22":423473194,"M23":3488698701,"M24":1456583924,"M25":183129389,"M26":4146690404,"M27":42837826,"M28":2205659105,"M29":3692392871,"M30":3025865038,"M31":239414938,"M32":1856263920,"V1":3141193803,"V2":609416104,"V3":2302200157,"V4":2106600063,"V5":1607644373,"V6":664588824,"V7":2585212271,"V8":1874587341,"V9":1033828847,"V10":4005259245,"V11":1325097939,"V12":3234479025,"V13":2871964029,"V14":1505165045,"V15":3794117400,"G6":1429362844,"G14":1042141227,"G38":1189293165,"G46":2820344670,"E22":19800206,"E26":3303807326,"A9":630859013,"A11":43570356,"M7":263503133,"M16":2479694046,"R1":3030978765,"R15-A":2364380713,"R16-A":2507280540,"R16-B":120864506,"R16-C":4244423993,"R16-D":911313358,"R16-E":1781072045,"R16-F":741137932,"R16-G":3647203128,"R16-H":771854607,"R16-I":2506950377,"R16-J":1755251106,"R16-K":3156025854,"R16-L":4234075446,"R16-M":357848466,"R16-N":1459108033,"R16-O":252209661,"R16-P":3825416617,"R19-A":1804705765,"R20-A":1264302825,"C12":3600632131,"C20":3657505297,"C21":2156311999,"C186":4284201253,"C187":666006334,"C927":2202179464,"U14":2837324836,"U30":400921528,"U37":4019191599,"U49":500953814,"B2":3023358378,"B4":3152224339,"B5":2739116072,"P3":1762637978,"P5":111088433,"P10":1008382930,"P11":1664923319,"G20":2956843363}]
 const notes={"L35":"§ 7º vetado. O art. 36 também foi vetado. Separe as sanções administrativas das judiciais.","L36-A":"Incluído pela Lei 15.504/2026. A destinação ao fundo dura cinco anos.","L41-A":"Incluído pela Lei 15.352/2026. O início da vigência foi em 17/03/2026.","D53":"Este dispositivo revoga o Decreto 9.856/2019. O próprio art. 53 não foi revogado por essa cláusula.","M7":"Inciso X alterado pela LGPD. A exclusão não elimina as obrigações legais de guarda.","M16":"Inciso II alterado pela LGPD. Observe os limites de finalidade.","U37":"§ 4º vetado. A omissão de dado essencial é tratada no § 3º.","P11":"§ 4º vetado. Consulte o § 5º na redação da Lei 14.318/2022 e os §§ 6º e 7º conforme a Lei 13.793/2019.","G20":"§ 3º vetado. O direito de solicitar revisão não contém garantia expressa de revisão por pessoa natural.","D50":"Regra de transição. Identifique a condição e o período descritos no enunciado antes de aplicar a norma.","D51":"Regra de transição. Identifique a condição e o período descritos no enunciado antes de aplicar a norma.","D52":"Regra de transição. Identifique a condição e o período descritos no enunciado antes de aplicar a norma."}
 const refs={"C20":"4815","C21":"4815","C186":"6792","C927":"6792","R16-J":"987","R16-L":"987"}
 function caution(s,id){return s>0&&(Object.hasOwn(notes,id)||Object.hasOwn(refs,id)||id==='M19')}
 function precedent(id){
  const ref=refs[id]
  if(ref==='4815')return '<p>Biografias não exigem autorização prévia. Diferencie esse caso do uso comercial de imagem em publicidade. '+link('https://portal.stf.jus.br/processos/listarProcessos.asp?classe=ADI&numeroProcesso=4815','STF · ADI 4815')+'</p>'
  if(ref==='6792')return '<p>Em questões sobre atividade jornalística, confira o contexto específico das ADIs 6792 e 7055 antes de aplicar a regra geral. '+link('https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=539357','STF · liberdade de imprensa')+'</p>'
  return ''
 }
 // 10.5 · Data da conferência textual, exibida por dispositivo. Não é data de
 // vigência: redação posterior à conferência exige nova leitura da fonte.
 const checkedAt='25/12/2026',checkedAtISO='2026-12-25'
 const stale105=(now=Date.now())=>now-Date.parse(checkedAtISO+'T12:00:00')>45*86400000
 const edital='https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/FADDE4A9EB6170A9F36B0D8CB754C2BDA4DAC115D16022CF436ACE3E681DC242.html'
 const labels={ok:'Texto conferido',court:'Jurisprudência',check:'Atenção',past:'Histórico',out:'Inaplicável',pending:'Conferência pendente'}
 const link=(url,msg)=>'<a target="_blank" rel="noopener" href="'+url+'">'+safe(msg)+' ↗</a>'
 const mark=(type,msg=labels[type])=>'<span class="mark78 '+type+'">'+safe(msg)+'</span>'
 const checksum=body=>Array.from(body).reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,7)
 function assess(x){
  const s=memoriaANPD.current(),id=String(x.id),body=x.body||''
  const source=s===0?'G':s===1?(id[0]==='L'?'E':'A'):id[0]
  const checked=proof[s][id]===checksum(body)
  const inactive=/^(vetado|revogado)$/i.test(x.row[1])
  const amendment=/redação dada|acrescid[oa] pel|revogad[oa] pel|\(\s*vetado/i.test(body)||source==='R'
  const court=s===2&&(id==='M19'||!!refs[id])
  const past=s===0&&['5','55-A','55-C'].includes(id)
  const tags=[checked?'ok':'pending']
  if(inactive)tags.push('out')
  else {
   if(amendment||s>0&&notes[id])tags.push('check')
   if(court)tags.push('court')
   if(past)tags.push('past')
  }
  const unit=s===2?x.head.split('Edital ').at(-1):s===0?'2':'3'
  return {id,source,checked,checkedAt:checked?checkedAt:null,inactive,tags,unit,flag:inactive?x.row[1]:court?labels.court:amendment?labels.check:null}
 }
 function inspect(rows){return rows.map(assess).filter(x=>x.flag)}
 function matches(id){
  const filter=$('#state78')?.value
  return !filter||assess(recordOf(id)).tags.includes(filter)
 }
 function panel(){
  const records=shelf.map(assess)
  const counts=Object.fromEntries(Object.keys(labels).map(k=>[k,records.filter(r=>r.tags.includes(k)).length]))
  return '<section class="legalAudit"><h2>Auditor Jurídico</h2><p>'+counts.ok+' de '+records.length+' textos conferidos com a fonte oficial em '+checkedAt+' · '+counts.pending+' pendentes</p>'+(stale105()?'<p role="alert">Conferência com mais de 45 dias. Reconfira os dispositivos na fonte oficial antes de memorizar.</p>':'')+'<small>A marca de texto conferido não certifica vigência nem gabarito.</small>'+
   '<label>Filtrar por situação <select id="state78" onchange="lookupLaw()"><option value="">Todos os registros</option>'+
   Object.keys(labels).filter(k=>counts[k]).map(k=>'<option value="'+k+'">'+labels[k]+' ('+counts[k]+')</option>').join('')+'</select></label>'+
   '<details><summary>Fontes e limites do edital</summary><p>Conferência de conteúdo em 25/12/2026. Notas editoriais e vetos parciais podem aparecer separadamente. Os filtros podem se sobrepor. Os comentários são didáticos. Os links externos exigem internet e podem mostrar redação posterior.</p>'+
   '<p>Legislação em vigor até 21/12/2026. Normas fora de vigor só entram se expressamente previstas. Para jurisprudência dos tribunais superiores, observe a publicação até 30 dias antes da prova, ou seja, 19/03/2027 se mantida a data de 18/04/2027.</p>'+
   link(edital,'Edital de abertura · 16.32 a 16.33.1 e item 17')+'</details></section>'
 }
 function notice(id,practice=true){
  const x=recordOf(id)
  if(!x)return ''
  const a=assess(x),s=memoriaANPD.current()
  const extra=(s&&notes[id]?'<p><b>Para a prova</b> · '+safe(notes[id])+'</p>':'')+(s===2?precedent(id):'')+(s===2&&/^[BP]/.test(id)?'<p>'+link('https://legis.senado.leg.br/norma/'+(id[0]==='B'?'413161/publicacao/15762397':'572571/publicacao/34620969'),'Conferência complementar · Senado')+(id==='P11'?' · '+link('https://legis.senado.leg.br/sdleg-getter/documento?disposition=inline&dm=9126115#page=2','§ 5º atualizado · Lei 14.318/2022'):'')+'</p>':'')
  const note=a.inactive?'<p>'+safe(x.row[1])+'. Apenas para consulta histórica. Excluído da agenda.</p>':
   (a.tags.includes('check')&&!notes[id]?'<p>Há alteração ou ressalva. Confira a redação de cada inciso, incluindo vetos e revogações parciais.</p>':'')+
   (a.tags.includes('past')?'<p>Questões antigas podem usar nomenclatura anterior. Compare os arts. 5º, XIX, e 55-A com a Lei 15.352/2026.</p>':'')+
   (a.tags.includes('court')&&!precedent(id)?'<p>Separe a literalidade do art. 19 da tese sobre responsabilidade por conteúdo de terceiros. Confira os acórdãos, os embargos e as datas de publicação. '+[987,533].map(n=>link('https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num='+n,'STF · Tema '+n)).join(' · ')+'</p>':'')
  return '<aside class="audit78" role="note">'+a.tags.slice().reverse().map(k=>mark(k)).join(' ')+extra+note+
   '<small>'+(a.checked?'Conferido em '+a.checkedAt+' · ':'Sem conferência registrada · ')+link(src[a.source],'Fonte oficial')+(a.source==='R'?' · '+link(src.alt,'Decreto 12.975/2026'):'')+' · '+(s===2?'Direito Digital':'Conhecimentos gerais')+' · Edital '+safe(a.unit)+'</small>'+
   (!a.checked?'<p>Compare o dispositivo com a fonte antes de memorizar. O trecho local pode ser parcial.</p>':'')+
   (!a.inactive&&practice?btn('Praticar de memória',"memoriaANPD.start('"+a.id+"')"):'')+'</aside>'
 }
 function comparison(index){
  const digital=memoriaANPD.current()===2
  const [srcId,n,keyOld,ref]=digital?officialItems[index]:exams[index]
  if(keyOld==='X'||keyOld.length!==1)return mark('out',keyOld==='X'?'Anulada · sem treino':'Padrão discursivo')
  const ids=digital?[ref]:ref,dispute=!digital&&srcId===24&&n===88
  const changed=!digital&&(srcId===22&&n===98||srcId===1&&n===93||srcId===15&&n===68||srcId===11&&n===39)
  const note=dispute?'Divergência conceitual. Compare finalidade e adequação. Sem pontuação.':
   digital&&ref==='M19'?'Confira os Temas 987 e 533 antes de aplicar a resposta.':
   changed?'Terminologia ou estrutura alterada. Confira a redação do edital.':'Reavalie a resposta conforme o marco do edital.'
  return '<div class="comparison78">'+mark('past','Gabarito histórico · '+keyOld)+' '+mark(dispute||changed?'check':digital&&ref==='M19'?'court':'pending')+
   '<p>'+note+'</p>'+ids.map(id=>recordOf(id)?link(src[digital?id[0]:'G'],labelArt(id)):'').join(' · ')+
   (dispute?'':'<label>Minha resposta com base no edital <select onchange="auditorANPD.compare('+index+',this)">'+
   ['','A','B','C','D','E'].filter(v=>!v||(!digital?[11,14].includes(srcId):['4','5','8','9','16','17'].includes(srcId))||'CE'.includes(v)).map(v=>'<option value="'+v+'"'+(d.legal78?.[index]===v?' selected':'')+'>'+(v||'A conferir')+'</option>').join('')+'</select></label><small role="status">'+result(d.legal78?.[index],keyOld)+'</small>')+'</div>'
 }
 const result=(value,old)=>!value?'Sem avaliação pessoal.':value===old?'Sua leitura coincide com o gabarito histórico.':'Sua leitura diverge do gabarito. Confira a fonte e o comentário.'
 function compare(i,el){
  const old=(memoriaANPD.current()===2?officialItems:exams)[i][2]
  d.legal78??={}
  d.legal78[i]=el.value
  el.parentNode.nextElementSibling.textContent=result(el.value,old)
  save()
 }
 function valid(x){
  const rows=memoriaANPD.current()===0?exams:memoriaANPD.current()===2?officialItems:[]
  return x.legal78===undefined||x.legal78&&typeof x.legal78==='object'&&!Array.isArray(x.legal78)&&Object.entries(x.legal78).every(([i,v])=>/^\d+$/.test(i)&&rows[i]&&typeof v==='string'&&/^[A-E]?$/.test(v))
 }
 return {caution,inspect,assess,panel,notice,matches,comparison,compare,valid,checkedAt,stale105}
})()
