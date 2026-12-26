// Classificador local por vizinhos mais próximos com pesos TF-IDF.
const tutor91=(()=>{
 const stop=new Set('como para qual quando quais porque uma uns onde das dos nos nas tem que pode isso sao nao ser entre pelo pela esse essa devo lei art sobre segundo deve dados pessoais direito explicar'.split(' '))
 function tokens(s){
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>w.length>2&&!stop.has(w)).map(w=>w.length>5?w.replace(/oes$/,'ao').replace(/s$/,''):w)||[]
 }
 const records=course.flatMap(([title,,,items],i)=>items.filter(r=>Number.isInteger(r[8])&&bank[r[8]]).map(r=>({r,title,i:i+3})))
 const docs=records.flatMap(({r},i)=>[r[1]+' '+r[2],r[4]+' '+r[5],r[6]+' '+r[7]].map(text=>({i,terms:tokens(text)})))
 const freq=new Map()
 for(const doc of docs)for(const t of new Set(doc.terms))freq.set(t,(freq.get(t)||0)+1)
 function vector(terms){
  const v=new Map()
  for(const t of terms)if(freq.has(t))v.set(t,(v.get(t)||0)+1)
  let length=0
  for(const [t,n] of v){
   const weight=(1+Math.log(n))*Math.log(1+docs.length/freq.get(t))
   v.set(t,weight);length+=weight*weight
  }
  for(const [t,w] of v)v.set(t,w/Math.sqrt(length))
  return v
 }
 for(const doc of docs)doc.v=vector(doc.terms)
 function predict(q){
  const input=vector(tokens(q))
  if(!input.size)return []
  const votes=new Map()
  const top=docs.map(({i,v})=>({i,score:[...input].reduce((a,[t,w])=>a+w*(v.get(t)||0),0)})).filter(x=>x.score>.09).sort((a,b)=>b.score-a.score).slice(0,9)
  for(const {i,score} of top)votes.set(i,(votes.get(i)||0)+score*score)
  return [...votes].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([i])=>records[i])
 }
 etapasANPD.push(({box,subjects,current,previous})=>{
  const root=document.createElement('details')
  root.id='tutor91';root.open=!!previous.querySelector('#tutor91')?.open
  root.innerHTML='<summary>Tutor local · '+subjects[current][0]+'</summary><p>Faça uma pergunta sobre esta disciplina. O classificador aproxima sua pergunta de exemplos e comentários das aulas. Confira a lei seca antes de responder.</p><form><input aria-label="Pergunta ao tutor" maxlength="500" placeholder="Qual é a sua dúvida?" required><button>Encontrar explicação</button></form><p role="status"></p><div></div><small>Consulta local, sem envio de dados. As explicações vêm do curso. A busca não produz parecer jurídico nem nota de discursiva.</small>'
  const input=root.querySelector('input'),out=root.querySelector('div')
  const last=[...(d.errors||[])].reverse().find(i=>Number.isInteger(i)&&bank[i])
  if(last!==undefined){
   const retry=document.createElement('button')
   retry.textContent='Investigar último erro ou branco'
   retry.onclick=()=>{input.value=bank[last][1];root.querySelector('form').requestSubmit()}
   root.querySelector('form').after(retry)
  }
  root.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const items=predict(input.value)
   root.querySelector('[role=status]').textContent=items.length?items.length+' sugestões para revisar':'Sem correspondência suficiente. Tente termos específicos ou outra disciplina.'
   out.replaceChildren()
   for(const {r,i,title} of items){
    const part=document.createElement('section')
    const p=t=>{const el=document.createElement('p');el.textContent=t;part.append(el)}
    p(title+' · '+r[1])
    const b=document.createElement('button')
    b.textContent='Consultar fonte · '+r[0]
    b.onclick=()=>lesson(i,course[i-3][3].indexOf(r))
    part.append(b)
    p(r[4])
    if(r[5])p('Exemplo · '+r[5])
    const item=bank[r[8]]
    if(d.errors?.includes(r[8]))p('Este item consta no seu caderno de erros.')
    p('Julgue · '+item[1])
    const hint=document.createElement('details')
    hint.innerHTML='<summary>Conferir resposta</summary>'
    hint.append(document.createTextNode((item[0]==='C'?'Certo. ':'Errado. ')+item[2]))
    part.append(hint)
    out.append(part)
   }
  }
  box.append(root)
 })
 return {predict}
})()
