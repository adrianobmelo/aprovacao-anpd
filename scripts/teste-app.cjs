const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try {
 const ctx=await browser.newContext({viewport:{width:820,height:1180}})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('dialog',dialog=>dialog.accept())
 await p.goto('http://127.0.0.1:8765/')
 await p.waitForSelector('nav button',{timeout:8000})
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
 // Constitucional: curso, lei seca, questões, revisão e cópia.
 {
  const c=await browser.newContext({viewport:{width:820,height:1180}})
  const cf=await c.newPage(),errs=[]
  cf.on('pageerror',e=>errs.push(e.message))
  await cf.goto('http://127.0.0.1:8765/')
  await cf.locator('.subjects button').filter({hasText:'Direito Constitucional'}).click()
  await cf.getByRole('heading',{name:'Teoria constitucional'}).waitFor()
  await cf.getByRole('button',{name:'Continuar aula'}).click()
  await cf.getByRole('heading',{name:/Lei seca|Leitura inicial/}).waitFor()
  await cf.getByRole('button',{name:'Concluir aula'}).click()
  await cf.getByRole('button',{name:'Resolver questões'}).click()
  await cf.getByRole('button',{name:'Certo',exact:true}).click()
  assert.match(await cf.locator('[role=status]').last().innerText(),/Acerto/)
  const valid=await cf.evaluate(()=>cursoCF.valid(d.cf99)&&d.coverage83.cf1===true)
  assert.ok(valid)
  await cf.evaluate(()=>sairPT())
  await cf.locator('.subjects button').filter({hasText:'Direito Constitucional'}).click()
  await cf.locator('main').getByRole('button',{name:'Revisão'}).click()
  await cf.getByRole('heading',{name:'Revisão de memória'}).waitFor()
  await cf.evaluate(()=>sairPT())
  await cf.locator('.subjects button').filter({hasText:'Direito Constitucional'}).click()
  await cf.locator('main').getByRole('button',{name:'Simulado'}).click()
  await cf.getByRole('button',{name:'Iniciar simulado'}).click()
  await cf.getByRole('button',{name:'Certo',exact:true}).click()
  assert.ok(await cf.evaluate(()=>cursoCF.valid(d.cf99)))
  assert.deepEqual(errs,[])
  await c.close()
 }

 // Regulação: curso, questões e cópia.
 {
  const c=await browser.newContext({viewport:{width:820,height:1180}})
  const rg=await c.newPage(),errs=[]
  rg.on('pageerror',e=>errs.push(e.message))
  await rg.goto('http://127.0.0.1:8765/')
  await rg.locator('.subjects button').filter({hasText:'Regulação'}).click()
  await rg.getByRole('heading',{name:'Estado, mercado e falhas de mercado'}).waitFor()
  await rg.getByRole('button',{name:'Continuar aula'}).click()
  await rg.getByRole('button',{name:'Concluir aula'}).click()
  await rg.getByRole('button',{name:'Resolver questões'}).click()
  await rg.getByRole('button',{name:'Certo',exact:true}).click()
  assert.match(await rg.locator('[role=status]').last().innerText(),/Acerto/)
  assert.ok(await rg.evaluate(()=>cursoRG.valid(d.rg100)&&d.coverage83.rg1===true))
  assert.deepEqual(errs,[])
  await c.close()
 }

 // Proteção de Dados: curso, questões, matriz detalhada e cópia.
 {
  const c=await browser.newContext({viewport:{width:820,height:1180}})
  const pb=await c.newPage(),errs=[]
  pb.on('pageerror',e=>errs.push(e.message))
  await pb.goto('http://127.0.0.1:8765/')
  await pb.locator('.subjects button').filter({hasText:'Proteção de Dados'}).click()
  await pb.getByRole('heading',{name:'Privacidade, intimidade e sigilo'}).waitFor()
  await pb.getByRole('button',{name:'Continuar aula'}).click()
  await pb.getByRole('button',{name:'Concluir aula'}).click()
  await pb.getByRole('button',{name:'Resolver questões'}).click()
  await pb.getByRole('button',{name:'Errado',exact:true}).click()
  assert.match(await pb.locator('[role=status]').last().innerText(),/Acerto/)
  assert.ok(await pb.evaluate(()=>cursoPB.valid(d.pb101)&&d.parts84['pb1.1']===true))
  assert.deepEqual(errs,[])
  await c.close()
 }

 // Teclado, ampliação e retorno de foco na matriz.
 {
  await p.setViewportSize({width:320,height:900})
  for(const colorScheme of ['light','dark']){
   await p.emulateMedia({colorScheme})
   const entry=p.getByRole('button',{name:'Matriz do edital'})
   await entry.focus();await p.keyboard.press('Enter')
   assert.equal(await p.evaluate(()=>document.activeElement?.textContent),'Matriz do edital')
   await p.locator('#coverageQuery').focus()
   await p.keyboard.type('LINDB')
   const summary=p.locator('.coverageSection summary').first()
   await summary.focus();await p.keyboard.press('Enter')
   assert.ok(await p.locator('.coverageSection details').first().evaluate(el=>el.open))
   await p.getByRole('button',{name:'Voltar ao início'}).focus();await p.keyboard.press('Enter')
   assert.equal(await p.evaluate(()=>document.activeElement?.textContent),'Matriz do edital')
   await p.locator('#sizeUX').click()
   await entry.click()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1))
   await p.getByRole('button',{name:'Voltar ao início'}).click()
   await p.locator('#sizeUX').click()
  }
  await p.emulateMedia({colorScheme:'light'})
  await p.setViewportSize({width:820,height:1180})
 }

 // Matriz 9.8: navegação, filtros e consulta preservam o histórico.
 {
  const before=await p.evaluate(()=>JSON.stringify([localStorage.getItem('anpd-1'),localStorage.getItem('coverage83')]))
  await p.getByRole('button',{name:'Matriz do edital'}).click()
  await p.getByRole('heading',{name:'Matriz do edital'}).waitFor()
  await p.locator('#coverageFilter').selectOption('Regulação')
  await p.locator('#coverageQuery').fill('LINDB')
  assert.equal(await p.locator('.coverageSection details').count(),1)
  await p.locator('.coverageSection summary').click()
  assert.match(await p.locator('.coverageSection').innerText(),/LINDB/)
  await p.getByRole('button',{name:'Voltar ao início'}).click()
  assert.equal(await p.evaluate(()=>document.activeElement?.textContent),'Matriz do edital')
  for(const width of [320,507,768,820]){
   await p.setViewportSize({width,height:1024})
   await p.getByRole('button',{name:'Matriz do edital'}).click()
   assert.equal(await p.locator('.coverageSection').count(),10)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1))
   await p.getByRole('button',{name:'Voltar ao início'}).click()
  }
  await p.setViewportSize({width:820,height:1180})
  await p.evaluate(()=>navigator.serviceWorker.ready)
  await ctx.setOffline(true)
  await p.reload()
  await p.getByRole('button',{name:'Matriz do edital'}).click()
  assert.equal(await p.locator('.coverageSection').count(),10)
  await p.getByRole('button',{name:'Voltar ao início'}).click()
  await ctx.setOffline(false)
  const after=await p.evaluate(()=>JSON.stringify([localStorage.getItem('anpd-1'),localStorage.getItem('coverage83')]))
  assert.equal(after,before)
 }

 // Falha real de escrita simulada em uma sessão de navegador isolada.
 {
  const tab=await browser.newPage({viewport:{width:820,height:1180}})
  tab.on('pageerror',e=>errors.push(e.message))
  await tab.goto('http://127.0.0.1:8765/')
  await tab.waitForSelector('.subjects button',{timeout:8000})
  await tab.evaluate(()=>{
   const original=Storage.prototype.setItem
   const fail=function(k,value){if(k===key)throw new DOMException('Quota simulada','QuotaExceededError');return original.call(this,k,value)}
   start(0)
   const before=JSON.stringify(d),stored=localStorage.getItem(key),count=d.history.length
   const requireOK=(yes,msg)=>{if(!yes)throw Error(msg)}
   $('main .levelPick').value='3'
   try{
    Storage.prototype.setItem=fail
    answer(0)
    requireOK(JSON.stringify(d)===before&&localStorage.getItem(key)===stored&&!d.run.a,'Resposta não persistida alterou progresso')
    requireOK(document.querySelector('#warn[role=alert]')?.textContent.includes('Armazenamento indisponível'),'Aviso acessível ausente')
    let activated=false
    offer({postMessage(){activated=true}})
    document.querySelector('#refresh').click()
    requireOK(!activated,'Atualização permitida com falha de salvamento')
   }finally{Storage.prototype.setItem=original}
   $('main .levelPick').value='3'
   answer(0);answer(0)
   requireOK(d.history.length===count+1&&JSON.parse(localStorage.getItem(key)).history.length===count+1&&!document.querySelector('#warn'),'Nova tentativa não persistiu exatamente uma vez')
   const invalid=copia810.snapshot()
   invalid.data[key].runAdm952={ids:['inexistente'],j:0,hits:0}
   let rejected=false
   try{copia810.parse(JSON.stringify(invalid))}catch{rejected=true}
   requireOK(rejected&&d.history.length===count+1,'Backup inválido não rejeitado')
  })
  await tab.close()
 }
 // Cobertura declarada e desempenho são independentes.
 {
   const tab=await browser.newPage({viewport:{width:390,height:844}})
   tab.on('pageerror',e=>console.error(e.message))
   await tab.goto('http://127.0.0.1:8765/#edital83')
   await tab.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
   await tab.evaluate(()=>{d.history=[1,1,-1,0];save()})
   await tab.reload()
   const panel=tab.locator('#edital83')
   assert.equal(await panel.locator('input').count(),84) // 83 + lg11 Enunciado 1/2023 (10.8)
   await panel.locator('[data-code=lg] summary').click()
   assert.match(await panel.locator('[data-code=lg] p').innerText(),/Saldo 1 em 4/)
   await panel.locator('[data-item=lg1]').check()
   await panel.locator('[data-filter=Pendentes]').click()
   assert.equal(await panel.locator('input').count(),83)
   await tab.reload()
   assert.ok(await panel.locator('[data-item=lg1]').isChecked())
   assert.deepEqual(await tab.evaluate(()=>d.history),[1,1,-1,0])
   await tab.click('#sync90 summary')
   const file90=await tab.evaluate(()=>{const pack=copia810.snapshot();pack.data[key].history.push(-1);return JSON.stringify(pack)})
   await tab.setInputFiles('#sync90 input[type=file]',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(file90)})
   await tab.waitForSelector('#sync90 input[type=checkbox]',{timeout:5000})
   assert.equal(await tab.locator('#sync90 input:checked').count(),0)
   await tab.check('#sync90 input[type=checkbox]')
   tab.once('dialog',x=>x.accept())
   await tab.click('#sync90 div button')
   await tab.waitForFunction(()=>typeof d!=='undefined'&&d.history.length===5,null,{timeout:6000})
   assert.equal(await tab.evaluate(()=>JSON.parse(localStorage.getItem(copia810.undo)).data[key].history.length),4)
   async function auditUX(){
    await tab.emulateMedia({reducedMotion:'reduce'})
    const labels=['LGPD','ECA Digital','Direito Digital','Direito Administrativo','Português','Ética Pública','Direito Constitucional','Regulação','Proteção de Dados (básica)']
    assert.deepEqual(await tab.locator('.subjects button').allTextContents(),labels)
    assert.equal(await tab.locator('.subjects [aria-current]').count(),1)
    await tab.setViewportSize({width:768,height:1024})
    assert.ok(await tab.locator('.subjectsHint').isVisible(),'indicativo de rolagem do seletor em 768px')
    for(const night of [false,true]){
     await tab.evaluate(n=>{document.documentElement.classList.toggle('night',n);document.documentElement.classList.toggle('largeText',n)},night)
     for(const [width,height] of [[320,900],[507,1024],[768,1024],[1024,768],[820,1180],[1180,820]]){
      await tab.setViewportSize({width,height})
      const problems=await tab.evaluate(()=>{
       const issues=[]
       if(document.documentElement.scrollWidth>innerWidth)issues.push('rolagem horizontal')
       // 10.7: disciplinas em linha única rolável. O contêiner fica na tela e
       // cada botão precisa ser alcançável rolando a grade, sem corte de texto.
       const subjects=document.querySelector('.subjects'),srect=subjects.getBoundingClientRect()
       if(srect.left<0||srect.right>innerWidth+1)issues.push('grade de disciplinas fora da tela')
       if(subjects.scrollWidth>subjects.clientWidth+1&&!['auto','scroll'].includes(getComputedStyle(subjects).overflowX))issues.push('grade de disciplinas sem rolagem')
       for(const b of subjects.querySelectorAll('button')){
        const rect=b.getBoundingClientRect()
        if(rect.width<44||rect.height<44||b.scrollWidth>b.clientWidth+1)issues.push(b.textContent)
        subjects.scrollLeft=b.offsetLeft-subjects.offsetLeft
        const seen=b.getBoundingClientRect()
        if(seen.right<=srect.left||seen.left>=srect.right)issues.push(b.textContent+' inalcançável')
       }
       subjects.scrollLeft=0
       const sobre=document.querySelector('#sobreBtn'),rect=sobre.getBoundingClientRect()
       if(rect.width<44||rect.height<44||sobre.scrollWidth>sobre.clientWidth+1||rect.right>innerWidth+1||rect.left<0)issues.push(sobre.textContent)
       return issues
      })
      assert.deepEqual(problems,[],tab.url()+' · '+width+' · escuro='+night)
     }
    }
    await tab.evaluate(()=>document.documentElement.classList.remove('night','largeText'))
    await tab.locator('#sobreBtn').focus()
    await tab.keyboard.press('Enter')
    await tab.waitForSelector('#sobreApp[open]',{timeout:3000})
    await tab.keyboard.press('Escape')
    assert.ok(await tab.evaluate(()=>document.activeElement.id==='sobreBtn'&&!document.querySelector('#sobreApp').open))
   }
   async function checkAbout(){
    const before=await tab.evaluate(()=>[location.href,JSON.stringify(d),document.querySelector('main').innerHTML])
    await tab.click('#sobreBtn',{timeout:4000})
    await tab.waitForSelector('#sobreApp[open] svg',{timeout:4000})
    assert.equal(await tab.locator('#sobreApp h2').innerText(),'Aprovação ANPD')
    assert.ok(await tab.locator('#sobreApp').getByText('© 2026 Adriano Barbosa de Melo',{exact:true}).isVisible())
    assert.equal(await tab.locator('#sobreApp ol li').count(),5)
    assert.match(await tab.locator('#sobreApp small').innerText(),/Versão [0-9]+[.]/)
    for(const width of [320,820]){
     await tab.setViewportSize({width,height:840})
     assert.ok(await tab.evaluate(()=>{const el=document.querySelector('#sobreApp');return el.scrollWidth<=el.clientWidth&&el.querySelector('svg').clientWidth>200}))
    }
    await tab.locator('#sobreApp summary').last().click()
    await tab.click('#sobreApp button')
    assert.deepEqual(await tab.evaluate(()=>[location.href,JSON.stringify(d),document.querySelector('main').innerHTML]),before)
    assert.ok(await tab.evaluate(()=>document.activeElement.id==='sobreBtn'))
   }
   await tab.context().setOffline(true)
   for(const [file,q] of [['index.html','consentimento'],['eca.html','idade'],['digital.html','registros']]){
    await tab.goto('http://127.0.0.1:8765/'+file)
    await auditUX()
    await checkAbout()
    await tab.click('#tutor91 summary',{timeout:5000})
    await tab.fill('#tutor91 input',q)
    await tab.click('#tutor91 form button')
    await tab.waitForSelector('#tutor91 section',{timeout:4000})
    assert.equal(await tab.evaluate(()=>tutor91.predict('xzyqvvv').length),0)
    await tab.locator('#tutor91 section button').first().click()
    assert.ok(await tab.locator('main .read').count()>0)
   }
   await tab.goto('http://127.0.0.1:8765/')
   await tab.waitForSelector('.atalhos92',{timeout:5000})
   assert.equal(await tab.locator('.atalhos92 button').count(),9)
   for(const b of await tab.locator('.atalhos92 button').all()){
    await b.click({timeout:4000})
    assert.ok(await b.evaluate(el=>document.getElementById(el.getAttribute('aria-controls')).open))
   }
   for(const width of [320,390,768,820,1024,1180]){
    await tab.setViewportSize({width,height:950})
    assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.atalhos92 button')].every(el=>el.offsetHeight>=44)),'largura '+width)
   }
   assert.equal(await tab.locator('.unit84').count(),259)
   assert.ok(await tab.evaluate(()=>document.querySelector('#mapa84').textContent.includes('259 unidades')&&[...document.querySelectorAll('.unit84')].some(b=>b.textContent.includes('11. Enunciado ANPD 1/2023'))&&[...document.querySelectorAll('.unit84')].some(b=>b.textContent.includes('2.7 · Participação'))),'mapa 259 com lg11 e ec2.7')
   const audit93=await tab.evaluate(()=>{
    const ids=[...document.querySelectorAll('.breve93')].map(el=>el.dataset.topic)
    const before=JSON.stringify(d)
    let units=0
    for(const id of ids){
     const lesson=aulas93.catalog.get(id)
     const el=document.querySelector('[data-topic="'+id+'"].breve93')
     const n=mapa84.parts[id]?.length||1
     if(lesson.notes.length!==n||!lesson.notes.every(Boolean)||!lesson.item||!lesson.why||!['C','E'].includes(lesson.key))throw Error(id)
     units+=n
     if(![...el.querySelectorAll('a')].every(a=>a.href.startsWith('https://')))throw Error('fonte '+id)
     el.querySelectorAll('button')[lesson.key==='C'?0:1].click()
     if(!el.querySelector('[role=status]').textContent.startsWith('Acertou.'))throw Error('resposta '+id)
    }
    return [new Set(ids).size,units,JSON.stringify(d)===before]
   })
   assert.deepEqual(audit93,[54,132,true])
   assert.equal(await tab.locator('.admin95').count(),64)
   assert.equal(await tab.locator('.admin95 .tree94 details p').count(),192)
   assert.ok(await tab.evaluate(()=>[...document.querySelectorAll('.admin95')].every(el=>el.querySelector('a').href.startsWith('https://')&&[...el.querySelectorAll('p:not([role])')].every(p=>p.textContent.trim()))))
   await tab.click('.subjects button:text-is("Direito Administrativo")')
   assert.equal(await tab.locator('.subjects [aria-current]').innerText(),'Direito Administrativo')
   assert.equal(await tab.locator('.curso952 .hero').count(),1)
   await auditUX()
   const admNav=name=>tab.click('nav button:text-is("'+name+'")',{timeout:4000})
   await admNav('Aulas')
   assert.equal(await tab.locator('.curso952 article').count(),64)
   await tab.locator('.curso952 article button').first().click()
   assert.equal(await tab.locator('.admin95 .tree94 details[open]').count(),3)
   await tab.fill('.curso952 textarea','anotação de teste')
   await admNav('Biblioteca')
   assert.ok((await tab.locator('.curso952 article').first().innerText()).includes('anotação de teste'))
   await admNav('Mapas')
   assert.equal(await tab.locator('.map94').count(),20)
   await admNav('Discursiva')
   await tab.fill('.curso952 textarea','texto de teste')
   await checkAbout()
   await admNav('Questões')
   await tab.click('.curso952 button:text-is("Básico · 23")')
   await tab.click('.curso952 button:text-is("Certo")')
   await tab.reload()
   await tab.click('.curso952 button:text-is("Retomar treino")',{timeout:4000})
   await tab.click('.curso952 button:text-is("Próxima questão")',{timeout:4000})
   assert.ok((await tab.locator('.curso952 h1').innerText()).includes('2 de 23'))
   await admNav('Revisão')
   assert.equal(await tab.locator('.curso952 article').count(),1)
   await admNav('Discursiva')
   assert.equal(await tab.locator('.curso952 textarea').inputValue(),'texto de teste')
   await admNav('Início')
   for(const width of [320,768,1024]){
    await tab.setViewportSize({width,height:950})
    assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   await tab.click('.curso952 button:text-is("Edital detalhado")')
   await tab.waitForFunction(()=>document.querySelectorAll('.unit84').length===64,null,{timeout:4000})
   assert.equal(await tab.locator('.agenda95 h3').innerText(),'Direito Administrativo')
   assert.equal(await tab.locator('.unit84').count(),64)
   assert.equal(await tab.locator('.parts84 > details[open]').count(),2)
   await tab.click('.agenda95 button')
   assert.equal(await tab.locator('.admin95').count(),23)
   await tab.locator('.agenda95 button').nth(1).click()
   assert.equal(await tab.locator('.admin95').count(),41)
   await tab.fill('#mapa84 input','')
   assert.equal(await tab.locator('.map94').count(),54)
   assert.equal(await tab.locator('.map94 .tree94 details p').count(),162)
   assert.deepEqual(await tab.evaluate(()=>aprofundar94.official.map(({row})=>row[1]+row[2])),['53E','104C','106C','107E','110E'])
   await tab.click('#mapa84 > button')
   assert.equal(await tab.locator('.unit84').count(),132)
   await tab.fill('#mapa84 input','ae1.21')
   await tab.click('#mapa84 .breve93 summary')
   assert.equal(await tab.locator('.breve93 strong').count(),21)
   await tab.click('.map94 > summary')
   await tab.click('.map94 .tree94 summary')
   assert.ok(await tab.locator('.map94 .tree94 details p').first().isVisible())
   await tab.setViewportSize({width:390,height:844})
   assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await tab.click('.admin95 > summary')
   await tab.click('.admin95 .tree94 summary')
   await tab.click('.admin95 button')
   await tab.locator('.admin95 button').last().click()
   assert.ok(await tab.evaluate(()=>{
    const c=JSON.parse(localStorage.getItem('anpd-1')).admin95['ae1.21']
    return c.total===1&&c.hits===0&&c.due-c.last===600000&&document.documentElement.scrollWidth<=innerWidth
   }))
   await tab.click('.atalhos92 [aria-controls="prova88"]')
   await tab.click('#prova88 button',{timeout:5000})
   await tab.click('#folha88 button:text-is("Textos")',{timeout:5000})
   assert.equal(await tab.locator('#folha88 textarea').count(),2)
   await tab.click('#folha88 [data-close]')
   for(const file of ['eca.html','digital.html']){
    await tab.goto('http://127.0.0.1:8765/'+file)
    await tab.click('.subjects button:text-is("Direito Administrativo")',{timeout:5000})
    await tab.waitForURL('**/#direito-administrativo',{timeout:5000})
    await tab.waitForSelector('.curso952 .hero',{timeout:5000})
    await tab.click('.curso952 button:text-is("Edital detalhado")')
    await tab.waitForSelector('#mapa84[open] .agenda95 h3',{timeout:5000})
    assert.equal(await tab.locator('.unit84').count(),64)
   }
   await tab.close()
 }
 async function checkUX(name){
   await p.locator('.subjects [aria-current]').waitFor({timeout:5000})
   assert.equal((await p.locator('.subjects [aria-current]').innerText()).trim(),name)
   assert.equal(await p.locator('.hero .progress').count(),1)
   for(const [width,height] of [[320,900],[507,1024],[768,1024],[1024,768],[820,1180],[1180,820]]){
     await p.setViewportSize({width,height})
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow '+width)
     assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.subjects button')].every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)&&getComputedStyle(document.querySelector('.subjects')).display==='flex'&&['auto','scroll'].includes(getComputedStyle(document.querySelector('.subjects')).overflowX)),name+' css')
   }
   await p.setViewportSize({width:820,height:1180})
 }
 await checkUX('LGPD')
 await p.locator('#focusUX').click()
 assert.equal(await p.locator('header').isVisible(),false)
 await p.locator('#focusUX').click()
 assert.equal(await p.locator('header').isVisible(),true)
 await p.locator('#sizeUX').click()
 await p.getByText('Claro / escuro',{exact:true}).click()
 const result=await p.evaluate(async()=>{
 const check=(ok,m)=>{if(!ok)throw Error(m)}
 const backup5={done:{},counts:{},history:[1],errors:[],review:[],notes:'teste',hours:1,draft:'texto',library:{'5':{note:'lei',marks:[]}},mapNotes:{'0-0':'mapa'},run:{ids:[0,1],j:0,total:0}}
 const importData=x=>restore({files:[new File([JSON.stringify(x)],'anpd.json')]})
 await importData(backup5)
 check(d.draft==='texto'&&journal('5').note==='lei'&&d.mapNotes['0-0']==='mapa','backup 5')
 page(3);$('main .levelPick').value='3';answer(1);check(d.run.total===-1&&pending6(true).includes(0),'erro com certeza');end()
 for(let i=0;i<9;i++)page(i)
 lesson(3,0);selectionLaw={el:$('#text1'),start:0,end:5};highlight('1');check(journal('1').marks.length===1,'grifo')
 $('#tryit .levelPick').value='1';inlineAnswer(30,0);const afterInline=d.history.length;inlineAnswer(30,0);check(d.history.length===afterInline,'duplo toque na aula')
 page(8);practice6(0)
 for(let i=0;i<12;i++){
 $('main .levelPick').value='2';answer(bank[d.run.ids[d.run.j]][0]==='C'?0:1)
 if(i<11)next()
 }
 check(d.run.total===12,'treino');end()
 write6(0);$('#paper6').value='redação';$('#paper6').oninput()
 write6(11);$('#paper6').value='caso';$('#paper6').oninput()
 page(8);timer6(false)
 const x=[40,0,56,0,18,0,20,18,0,20,0]
 document.querySelectorAll('#score6 input').forEach((el,i)=>el.value=x[i]);calc6(true)
 check(score6(d.sims6[0].x).total===204&&score6([50,0,70,0,20,0,20,20,0,20,10]).total===250,'nota')
 check(!score6([50,1,...x.slice(2)])&&!score6([10,0,21,0,...x.slice(4)]).min,'limites')
 const copy=JSON.parse(localStorage.getItem(key));await importData(backup5);await importData(copy)
 check(d.writing6[0]==='redação'&&d.writing6[11]==='caso'&&d.attempts6.length===14&&d.deadline6>Date.now(),'backup 6')
 return [bank.length,topics.length,exams.length]
 })
 assert.ok(result[0]>=123&&result[1]>=16&&result[2]>=61)
 await p.reload();await ctx.setOffline(true);await p.reload()
 await p.getByRole('button',{name:'Estratégia',exact:true}).first().click({timeout:5000})
 assert.ok((await p.locator('main').innerText()).includes('204.00'))
 // A nova disciplina deve funcionar mesmo sem rede e preservar os outros cursos.
 const openCourse=async name=>{
   await p.getByRole('button',{name,exact:true}).click({timeout:5000})
   await p.waitForSelector('nav button',{timeout:5000})
 }
 await openCourse('Direito Digital')
 await p.waitForURL('**/digital.html',{timeout:5000})
 await checkUX('Direito Digital')
 assert.equal(await p.locator('#sizeUX').getAttribute('aria-pressed'),'true')
 const digital=await p.evaluate(async()=>{
   const check=(ok,m)=>{if(!ok)throw Error(m)}
   const original=localStorage.getItem('anpd-1')
   check(key==='anpd-digital-1'&&course.length===24&&bank.length===123,'disciplina')
   check(new Set(shelf.map(x=>x.id)).size===93,'artigos distintos')
   for(let i=0;i<7;i++)page(i)
   for(const [i,c] of course.entries())for(const [j,row] of c[3].entries()){
     lesson(i+3,j)
     check(document.querySelector('.statText').textContent.length>20 && bank[row[8]][1]===row[6].slice(2),'aula '+i)
   }
   library();$('#findLaw').value='Art. 16-L';lookupLaw()
   check(document.querySelectorAll('.entry').length===1 && $('#resultsLaw').innerText.includes('Presunção relativa'),'busca')
   realBank()
   check(document.querySelectorAll('.officialEntry').length===35,'acervo real')
   check(officialItems.every(x=>recordOf(x[3])&&officialSources[x[0]][1].startsWith('https://cdn.cebraspe.org.br/')),'fontes')
   markOfficial(0,0);check($('#respReal0').innerText.includes('Acerto'),'correção')
   markOfficial(0,-1);check(!d.official[officialKey(0)],'refazer')
   journal('M19').note='STF';lesson(3,0);inlineAnswer(0,2)
   const saved=localStorage.getItem(key)
   journal('M19').note=''
   await restore({files:[new File([saved],'digital.json')]})
   check(journal('M19').note==='STF'&&d.errors.includes(0),'backup digital')
   check(original===localStorage.getItem('anpd-1'),'isolamento')
   return course.length
 })
 assert.equal(digital,24)
 await openCourse('ECA Digital')
 await p.waitForURL('**/eca.html',{timeout:5000})
 await checkUX('ECA Digital')
 assert.equal(await p.evaluate(()=>course.length),19)
 await openCourse('LGPD')
 await p.waitForURL('http://127.0.0.1:8765/',{timeout:5000})
 assert.equal(await p.evaluate(()=>d.writing6[0]),'redação')
 // Ética e Português compartilham a interface, nunca as respostas.
 {
  const tab=await browser.newPage({viewport:{width:507,height:1024}})
  tab.on('pageerror',e=>errors.push(e.message))
  tab.setDefaultTimeout(5000)
  const click=name=>tab.locator('.cursoPT').getByRole('button',{name,exact:true}).click()
  await tab.goto('http://127.0.0.1:8765/eca.html')
  await tab.click('.subjects button:text-is("Ética Pública")')
  await tab.waitForSelector('.cursoPT .hero')
  await tab.click('nav button:text-is("Aulas")')
  assert.equal(await tab.locator('.ptTopics article').count(),7)
  assert.equal(await tab.locator('.subjects [aria-current]').innerText(),'Ética Pública')
  await tab.locator('.ptTopics button').first().click()
  assert.match(await tab.locator('.cursoPT a').first().getAttribute('href'),/^https:/)
  await click('Concluir aula')
  await click('Resolver questões')
  await click('Em branco')
  await tab.click('nav button:text-is("Início")')
  await click('Simulado')
  await click('Iniciar simulado')
  await click('Errado')
  await tab.click('.subjects button:text-is("Português")')
  await tab.click('nav button:text-is("Aulas")')
  assert.equal(await tab.locator('.ptTopics article').count(),21)
  assert.equal(await tab.evaluate(()=>!!d.pt96),false)
  await tab.click('.subjects button:text-is("Ética Pública")')
  await tab.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
  await tab.context().setOffline(true)
  await tab.reload()
  await click('Retomar simulado')
  assert.deepEqual(await tab.evaluate(()=>d.et97.run.answers),['E'])
  for(let i=1;i<7;i++)await click('Certo')
  assert.equal(await tab.evaluate(()=>copia810.parse(JSON.stringify(copia810.snapshot())).data[key].et97.runs),1)
  await click('Voltar ao início')
  await tab.waitForSelector('#mentor')
  assert.match(await tab.locator('#retencao955').textContent(),/Ética Pública/)
  await tab.close()
 }
 // Contrato visual das disciplinas que compartilham a página principal.
 {
  const dir=require('node:path').join(require('node:os').tmpdir(),'anpd-visual')
  require('node:fs').mkdirSync(dir,{recursive:true})
  const tab=await browser.newPage({viewport:{width:820,height:1180},reducedMotion:'reduce'})
  tab.on('pageerror',e=>errors.push(e.message))
  tab.setDefaultTimeout(5000)
  await tab.goto('http://127.0.0.1:8765/')
  const sheets=[]
  async function capture(){
   const png=await tab.screenshot({animations:'disabled'})
   sheets.push(png.toString('base64'))
  }
  const references=new Map()
  const courses=[['adm','Direito Administrativo'],['pt','Português'],['et','Ética Pública']]
  for(const [code,label] of courses){
   await tab.locator('.subjects').getByRole('button',{name:label,exact:true}).click()
   await tab.locator('.courseShell > .hero').waitFor()
   await tab.mouse.move(0,0)
   for(const [width,height] of [[320,900],[507,1024],[768,1024],[1024,768],[820,1180],[1180,820]]){
    await tab.setViewportSize({width,height})
    for(const dark of [false,true]){
     const key=width+'-'+(dark?'escuro':'claro')
     const result=await tab.evaluate(async({dark,label})=>{
      const doc=document.documentElement
      doc.classList.toggle('night',dark)
      doc.classList.add('largeText')
      window.scrollTo(0,0)
      await document.fonts.ready
      const find=s=>document.querySelector(s)
      const issues=[],styles={}
      let minTarget=Infinity
      const current='.subjects [aria-current="page"]',selected='header nav [aria-current="page"]'
      if(document.querySelectorAll(current).length!==1||find(current).innerText.trim()!==label)issues.push('aba selecionada')
      if(document.querySelectorAll(selected).length!==1||find(selected).innerText.trim()!=='Início')issues.push('menu selecionado')
      const labels=[...document.querySelectorAll('header nav button')].map(b=>b.innerText.trim())
      const common=['Início','Aulas','Questões','Revisão']
      if(labels.filter(t=>common.includes(t)).join('|')!==common.join('|'))issues.push('ordem do menu: '+labels)
      if(find('.courseShell #mentor')||find('main #mentor'))issues.push('Mentor indevido')
      if(doc.scrollWidth>innerWidth)issues.push('rolagem horizontal')
      const shell='.courseShell > ',hero=shell+'section.hero',card=shell+'article:first-of-type'
      if(find(card+' h2')?.innerText.trim()!=='Seu desempenho')issues.push('cartão de desempenho')
      for(const selector of ['header nav',selected,hero,hero+' .tag',hero+' h1',hero+' p',hero+' .progress',hero+' .line',hero+' .actions button.primary',card,card+' h2',card+' button']){
       const el=find(selector)
       if(!el||!el.getClientRects().length){issues.push('ausente: '+selector);continue}
       const css=getComputedStyle(el),r=el.getBoundingClientRect()
       const signature=[css.fontFamily,css.fontSize,css.fontWeight,css.lineHeight,css.color,css.backgroundColor,css.backgroundImage,css.padding,css.borderRadius,css.borderWidth]
       if(selector==='header nav')signature.push(labels.join('|'))
       if([hero,card,hero+' .line',hero+' .progress'].includes(selector))signature.push(Math.round(r.x),Math.round(r.width))
       if(el.matches('button'))signature.push(css.minHeight)
       styles[selector]=signature
      }
      if(!find(hero+' .line i')?.style.width)issues.push('progresso sem valor')
      // 10.7: disciplinas em linha única rolável; fora da viewport só é corte
      // se o botão não for alcançável rolando a grade.
      const subjects=find('.subjects'),srect=subjects.getBoundingClientRect()
      if(srect.left<-.5||srect.right>innerWidth+.5)issues.push('corte: grade de disciplinas')
      if(subjects.scrollWidth>subjects.clientWidth+1&&!['auto','scroll'].includes(getComputedStyle(subjects).overflowX))issues.push('grade de disciplinas sem rolagem')
      for(const el of document.querySelectorAll('header nav button,.subjects button,.courseShell button,.courseShell h1,.courseShell h2,.courseShell .progress')){
       if(!el.getClientRects().length)continue
       const r=el.getBoundingClientRect()
       if(el.matches('button'))minTarget=Math.min(minTarget,r.height,r.width)
       if(el.matches('button')&&(r.height<44||r.width<44))issues.push('alvo pequeno: '+el.innerText)
       if(el.closest('.subjects')){
        if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)issues.push('corte: '+el.innerText)
        subjects.scrollLeft=el.offsetLeft-subjects.offsetLeft
        const seen=el.getBoundingClientRect()
        if(seen.right<=srect.left||seen.left>=srect.right)issues.push('inalcançável: '+el.innerText)
       }else if(r.left<-.5||r.right>innerWidth+.5||el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)issues.push('corte: '+el.innerText)
      }
      subjects.scrollLeft=0
      return {issues,styles,metrics:[labels.join('|'),Math.round(find(hero)?.getBoundingClientRect().width||0),Math.round(find(card)?.getBoundingClientRect().width||0),Math.floor(minTarget),doc.scrollWidth-innerWidth]}
     },{dark,label})
     await capture()
     console.log('QA visual [menu,hero px,cartão px,alvo mínimo px,excesso px]',code,key,JSON.stringify(result.metrics))
     assert.deepEqual(result.issues,[],label+' '+key+' '+result.issues.join(', '))
     if(code==='adm')references.set(key,result.styles)
     else for(const [selector,signature] of Object.entries(references.get(key))){
      assert.deepEqual(result.styles[selector],signature,label+' '+key+' difere de Administrativo em '+selector)
     }
    }
   }
   await tab.setViewportSize({width:820,height:1180})
   await tab.evaluate(()=>{document.documentElement.classList.remove('night','largeText');window.scrollTo(0,0)})
   await tab.click('nav button:text-is("Estratégia")')
   await tab.waitForSelector('.courseShell article button.primary')
   await tab.click('nav button:text-is("Aulas")')
   assert.ok(await tab.locator('.courseShell input[type=search]').evaluate(n=>n.offsetHeight>=44))
   await capture()
   await tab.locator('.courseShell article button').first().click()
   await capture()
   await tab.click('nav button:text-is("Questões")')
   if(code==='adm')await tab.click('.curso952 button:text-is("Básico · 23")')
   else await tab.click('.cursoPT button:text-is("Questões autorais")')
   await tab.click('.courseShell button:text-is("Certo")')
   await capture()
   await tab.click('nav button:text-is("Revisão")')
   await capture()
  }
  // Montagens só de telas sintéticas. Cada coluna corresponde a uma disciplina.
  for(let start=0;start<16;start+=4){
   const shots=Array.from({length:12},(_,i)=>sheets[i%3*16+start+Math.floor(i/3)])
   const jpg=await tab.evaluate(async shots=>{
    const c=document.createElement('canvas'),g=c.getContext('2d')
    c.width=900;c.height=1520;g.fillStyle='#999';g.fillRect(0,0,c.width,c.height)
    for(const [i,data] of shots.entries()){
     const im=new Image();im.src='data:image/png;base64,'+data;await im.decode()
     const scale=Math.min(298/im.width,378/im.height)
     g.drawImage(im,i%3*300,Math.floor(i/3)*380,im.width*scale,im.height*scale)
    }
    return c.toDataURL('image/jpeg',.72).split(',')[1]
   },shots)
   require('node:fs').writeFileSync(dir+'/comparacao-'+start+'.jpg',Buffer.from(jpg,'base64'))
   if(process.env.CI)for(const part of jpg.match(/.{1,3000}/g))console.log('ANPD_IMG_'+start+' '+part)
  }
  await tab.close()
  console.log('Comparação visual: 3 disciplinas, 6 larguras e 2 temas com texto ampliado')
 }
 // Português usa os dados da página principal, inclusive ao chegar de outra área.
 {
  const tab=await browser.newPage({viewport:{width:507,height:1024}})
  tab.on('pageerror',e=>errors.push(e.message))
  tab.setDefaultTimeout(5500)
  const click=name=>tab.locator('.cursoPT').getByRole('button',{name,exact:true}).click()
  await tab.goto('http://127.0.0.1:8765/digital.html')
  await tab.click('.subjects button:text-is("Português")')
  await tab.waitForSelector('.cursoPT .hero')
  await tab.click('nav button:text-is("Aulas")')
  assert.equal(await tab.locator('.ptTopics article').count(),21)
  assert.equal(await tab.locator('.subjects [aria-current]').innerText(),'Português')
  await tab.locator('.ptTopics button').first().click()
  assert.equal(await tab.locator('.ptMap details[open]').count(),3)
  await click('Concluir aula')
  await click('Resolver questões')
  await click('Em branco')
  assert.match(await tab.locator('.cursoPT').innerText(),/Gabarito/)
  await tab.click('nav button:text-is("Início")')
  await click('Provas oficiais')
  assert.equal(await tab.locator('.cursoPT details').count(),10)
  await click('Voltar a Português')
  await click('Simulado')
  await click('Iniciar simulado')
  await click('Certo')
  assert.equal(await tab.evaluate(()=>{
   const pack=copia810.snapshot()
   copia810.parse(JSON.stringify(pack))
   pack.data[key].pt96.run.answers[0]='?'
   try{copia810.parse(JSON.stringify(pack));return false}catch{return true}
  }),true)
  await tab.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
  await tab.context().setOffline(true)
  await tab.reload()
  await tab.waitForSelector('.cursoPT .hero')
  await tab.click('nav button:text-is("Aulas")')
  await tab.locator('.ptTopics button').first().click()
  await click('Resolver questões')
  assert.match(await tab.locator('.cursoPT h1').innerText(),/Questões comentadas/)
  await tab.click('nav button:text-is("Início")')
  await click('Retomar simulado')
  assert.deepEqual(await tab.evaluate(()=>d.pt96.run.answers),['C'])
  for(let i=1;i<21;i++)await click('Em branco')
  assert.equal(await tab.evaluate(()=>d.pt96.runs),1)
  await click('Voltar ao início')
  await tab.waitForSelector('#mentor')
  assert.equal(await tab.locator('.subjects [aria-current]').innerText(),'LGPD')
  await tab.close()
 }
 // A fila deve abrir a questão vencida em outra disciplina sem reagendá-la.
 {
  const tab=await browser.newPage({viewport:{width:507,height:1024}})
  await tab.goto('http://127.0.0.1:8765/eca.html')
  tab.on('pageerror',e=>errors.push(e.message))
  const seed=await tab.evaluate(()=>{
   const [id,future]=Array.from(administrativo95.catalog.keys())
   const now=Date.now(),card={...memoriaANPD.schedule(null,0,now-86400000),hits:0,total:1}
   localStorage.setItem('anpd-1',JSON.stringify({...empty,subject:'lgpd',admin95:{[id]:card,[future]:{...card,due:now+86400000}}}))
   return {id,card}
  })
  await tab.reload()
  assert.match(await tab.locator('.nextMentor').innerText(),/Direito Administrativo/)
  await tab.click('.nextMentor button')
  await tab.waitForSelector('.curso952 .admin95',{timeout:6000})
  assert.deepEqual(await tab.evaluate(()=>d.runAdm952.ids),[seed.id])
  assert.deepEqual(await tab.evaluate(id=>d.admin95[id],seed.id),seed.card)
  await tab.click('.mentorReturn button:first-of-type')
  await tab.waitForSelector('.nextMentor')
  assert.match(await tab.locator('.nextMentor').innerText(),/Retomar treino aberto/)
  assert.equal(await tab.locator('#retencao955 b').count(),9)
  await tab.close()
 }
 // Mentor em contexto isolado. Usa apenas histórico sintético.
 await p.evaluate(()=>{
   for(const k of ['anpd-1','anpd-eca-1','anpd-digital-1'])localStorage.removeItem(k)
   localStorage.setItem('anpd-eca-1',JSON.stringify({...empty,subject:'eca',done:{3:true},review:[{id:3,time:Date.now()-86400000}]}))
   localStorage.setItem('anpd-digital-1',JSON.stringify({...empty,subject:'digital',errors:[0]}))
 })
 await p.reload()
 const next=p.locator('.nextMentor')
 await p.locator('#mentor select').selectOption('30')
 assert.match(await next.innerText(),/ECA Digital/)
 assert.doesNotMatch(await next.innerText(),/Invalid Date|Data inválida/i)
 await next.locator('button').click()
 await p.locator('.mentorReturn').waitFor({timeout:5500})
 assert.match(p.url(),/eca.html/)
 await p.getByRole('button',{name:'Concluir bloco',exact:true}).click()
 assert.match(await next.innerText(),/Direito Digital/)
 await p.reload()
 assert.match(await p.locator('.mentorTop').innerText(),/5 de 30/)
 await next.locator('button').click()
 await p.locator('.mentorReturn').waitFor({timeout:5500})
 assert.match(p.url(),/digital.html/)
 await p.getByRole('button',{name:'Concluir bloco',exact:true}).click()
 assert.match(await next.innerText(),/aula 01/i)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('anpd-digital-1')).errors.length),1)
 await p.evaluate(()=>{
   const v=JSON.parse(localStorage.getItem('anpd-mentor-v1'))
   v.day='01/01/2000'
   localStorage.setItem('anpd-mentor-v1',JSON.stringify(v))
 })
 await p.reload()
 assert.match(await p.locator('.mentorTop').innerText(),/0 de 30/)
 assert.match(await next.innerText(),/ECA Digital/)
 await p.evaluate(()=>{
  localStorage.removeItem('anpd-eca-1')
  localStorage.removeItem('anpd-digital-1')
  localStorage.setItem('anpd-eca-1',JSON.stringify({...empty,subject:'eca',done:{},errors:[],review:[],history:[-1,-1,0,1,-1]}))
 })
 await p.reload()
 assert.match(await next.innerText(),/ECA Digital/)
 assert.match(await next.innerText(),/Saldo de -2/)
 await next.locator('button').click()
 await p.locator('.mentorReturn').waitFor({timeout:5500})
 assert.ok(await p.locator('.statText').count()>0)
 await p.getByRole('button',{name:'Voltar ao plano',exact:true}).click()
 await p.locator('#mentor details').first().locator('summary').click()
 await p.locator('.mentorCheck').first().click()
 await p.locator('.mentorCheck').first().click()
 assert.match(await p.locator('.mentorTop').innerText(),/0 de 30/)
 const analyst=p.locator('#performanceANPD')
 await analyst.locator('summary').click()
 assert.equal(await analyst.locator('article').count(),3)
 assert.match(await analyst.innerText(),/Saldo líquido/)
 for(const width of [320,507,820,1180]){
   await p.setViewportSize({width,height:1024})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'analista '+width)
 }
 await p.locator('#mentor select').selectOption('45')
 assert.equal(await analyst.locator('article').first().isVisible(),true)
 const metrics=await p.evaluate(()=>{
   const sample={history:[...Array(20).fill(1),...Array(10).fill(-1),...Array(5).fill(0),...Array(5).fill(1),null],attempts6:[[0,-1,3,100],[1,1,1,101]]}
   const before=JSON.stringify(sample)
   const a=analistaANPD.analyze(sample)
   return [a.total.n,a.total.net,a.recent.net,a.delta,a.highErrors,a.ignored,analistaANPD.analyze({history:[0]}).total.precision,analistaANPD.analyze({history:[1,-1]}).delta,JSON.stringify(sample)===before]
 })
 assert.deepEqual(metrics,[40,15,-5,-25,1,1,'—',null,true])
 // Treino autoral, retomada e separação das fontes em modo offline.
 for(const name of ['ECA Digital','Direito Digital','LGPD']){
  if(name!=='ECA Digital')await openCourse(name)
  await p.evaluate(()=>{if(d.run)end();page(3)})
  await p.locator('.cePanel').waitFor({timeout:6000})
  await p.evaluate(()=>{
   const a=armadilhasCE,rows=a.rows()
   if(rows.length!==8||rows.some(([id,...opts])=>opts.slice(0,3).some(s=>!bank[id][1].includes(s))))throw Error('pistas')
   if(a.valid({run:{trap80:true,ids:[-1]}}))throw Error('importação')
   a.start()
   if(d.run.ids.length!==4||new Set(d.run.ids).size!==4||$('.trapResult'))throw Error('início')
   const n=d.history.length
   $('.trapChoice button').click()
   if(d.history.length!==n||!$('.trapChoice [aria-pressed=true]'))throw Error('seleção')
   quiz()
   if(!$('.trapChoice [aria-pressed=true]')||!a.valid(d))throw Error('retomada')
   if($('.levelPick'))$('.levelPick').value='3'
   const item=d.run.ids[0]
   answer(0);answer(0)
   const c=coordenadorANPD
   if(!c.valid(d)||!c.valid({})||c.valid({activity801:{day:'x',ids:[item,item]}}))throw Error('registro diário')
   if(c.select([item,item],2).length||c.pending({...d,errors:[item]}).length)throw Error('item repetido')
   if(c.pending({errors:[item,item],activity801:{day:'ontem',ids:[item]}}).length!==1)throw Error('virada do dia')
   if(!$('.trapResult mark')||d.history.length!==n+1)throw Error('correção')
   next()
   if($('.trapChoice [aria-pressed=true]')||$('.trapResult'))throw Error('próxima')
   end();page(3)
  })
  const before=await p.evaluate(()=>d.history.length)
  await p.getByRole('button',{name:'Treino recomendado',exact:true}).click()
  const ids=await p.evaluate(()=>d.run.ids)
  assert.ok(await p.evaluate(()=>d.run.ids.every(id=>!coordenadorANPD.seen(d).has(id))))
  assert.ok(ids.length>0&&ids.length<=5&&new Set(ids).size===ids.length)
  await p.evaluate(()=>{especialistaCE.training(-1,10)})
  assert.deepEqual(await p.evaluate(()=>d.run.ids),ids)
  assert.equal(await p.locator('.ceTip').count(),0)
  await p.getByRole('button',{name:'Em branco',exact:true}).click()
  assert.equal(await p.locator('.ceTip').count(),1)
  assert.equal(await p.evaluate(()=>d.history.length),before+1)
  await p.evaluate(()=>{end();page(3)})
  assert.ok(await p.evaluate(()=>especialistaCE.choose()>=0))
  if(name==='ECA Digital')assert.match(await p.locator('.cePanel').innerText(),/apenas treino autoral/)
  else {
   await p.getByText('Artigos mais presentes no acervo',{exact:true}).click()
   await p.locator('.cePanel details').last().locator('button').first().click()
   assert.ok(await p.locator('main a[href*="cebraspe.org.br"]').count()>0)
  }
 }
 // Revisão por artigo, prioridade e migração com relógio controlado.
 const memory=await p.evaluate(async()=>{
  const m=memoriaANPD,n=1000000000,day=86400000
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  const grades=[0,1,2,3].map(g=>m.schedule(null,g,n))
  const intervals=grades.map(g=>m.schedule(grades[2],g.grade,n+3*day).due)
  check(intervals.every((v,i)=>!i||v>intervals[i-1]),'ordem dos intervalos após lembrança boa')
  const exam=Date.parse('2027-04-18T00:00:00-03:00')
  check(m.schedule(null,3,exam-2*day).due===exam-day,'véspera')
  check(m.schedule(null,3,exam).due>exam,'após prova')
  localStorage.setItem('anpd-memoria-v1',JSON.stringify({'0:3':{due:n}}))
  const legacy={review:[{id:3,time:n+day},{id:3,time:n-10,ok:true}]}
  m.init(legacy)
  check(m.entries(0,legacy,n).length===5&&legacy.memory78['1'].due===n,'migração por artigo')
  const other={review:legacy.review}
  m.init(other,false)
  check(other.memory78['1'].due===n+day,'importação isolada')
  localStorage.removeItem('anpd-memoria-v1')
  check(!m.valid({memory78:{'55-B':{due:n}}})&&!m.valid({memory78:{1:{due:'x'}}}),'cópia inválida')
  check(!m.cardId(103)&&m.cardId(111)==='Q111','separar histórico e treino misto')
  const urgent=m.schedule(null,0,n,3)
  check(m.entries(0,{memory78:{2:{due:n-1000},1:urgent}},n+600000)[0].strong,'erro com certeza')
  d.memory78={1:{due:n}}
  save();page(5)
  return grades.map(g=>g.due-n)
 })
 assert.deepEqual(memory,[600000,86400000,259200000,604800000])
 await p.getByRole('button',{name:'Iniciar revisão',exact:true}).click()
 assert.equal(await p.locator('.memoryPanel').count(),0)
 assert.equal(await p.locator('#answer78').isVisible(),false)
 await p.getByRole('button',{name:'Conferir resposta',exact:true}).click()
 assert.ok((await p.locator('#answer78 .statText').textContent()).includes('Art. 1'))
 await p.getByRole('button',{name:'Lembrei bem',exact:true}).click()
 assert.match(await p.locator('.memoryPanel').innerText(),/Sem revisões vencidas/)
 assert.ok(await p.evaluate(async()=>{
  const copy=JSON.parse(localStorage.getItem(key)),due=copy.memory78[1].due
  d.memory78={}
  await restore({files:[new File([JSON.stringify(copy)],'backup.json')]})
  return d.memory78[1]?.due===due&&due>Date.now()
 }))
 for(const [name,count] of [['LGPD',81],['Direito Digital',93],['ECA Digital',95],['LGPD',81]]){
  if(await p.evaluate(()=>memoriaANPD.current())!==['LGPD','ECA Digital','Direito Digital'].indexOf(name))await openCourse(name)
  assert.equal(await p.evaluate(()=>{
   page(6)
   const a=auditorANPD,m=memoriaANPD
   if(readings.some(row=>m.cardId(row[8])!==row[0]))throw Error('referência de questão')
   if(a.assess({...shelf[0],body:shelf[0].body+'x'}).checked)throw Error('texto alterado')
   if(m.current()===2){
    if(!$('.book').innerText.includes('Direito Digital')||$('#norma').options.length!==11)throw Error('normas')
    $('#norma').value='M';$('#state78').value='court';lookupLaw()
    if($('#resultsLaw').children.length!==1||!a.notice('M19').includes('Tema 987'))throw Error('STF')
    if(!a.comparison(0).includes('histórico'))throw Error('gabarito digital')
   }else if(m.current()===0){
    $('#state78').value='out';lookupLaw()
    if($('#resultsLaw').children.length!==8||a.notice('55-B').includes('Praticar'))throw Error('histórico LGPD')
    if(!a.comparison(0).includes('histórico'))throw Error('gabarito LGPD')
   }
   if(m.current()===2&&(!a.notice('P11').includes('§ 4º vetado')||!a.notice('P11').includes('9126115')||!a.notice('C20').includes('ADI 4815')||!a.caution(2,'G20')))throw Error('ressalvas digitais')
   if(m.current()===1&&(!a.notice('L35').includes('§ 7º vetado')||a.assess(recordOf('D53')).inactive))throw Error('ressalvas ECA')
   const count=shelf.filter(x=>a.assess(x).checked).length
   m.start(readings[0][0]);m.reveal()
   if(!$('#answer78 .statText').textContent.includes('Art. 1')||$('#answer78').hidden)throw Error('lei seca offline')
   page(6)
   return count
  }),count)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 // Auditoria local com registros fictícios.
 const audit=await p.evaluate(()=>auditorANPD.inspect([{id:'1',row:['1','Vetado'],head:''},{id:'2',row:['2','Conceitos'],head:''}]))
 assert.equal(audit.length,1)
 assert.equal(audit[0].flag,'Vetado')
 await p.evaluate(()=>page(6))
 await p.locator('.legalAudit').waitFor({timeout:5000})
 assert.match(await p.locator('.legalAudit').innerText(),/fonte oficial/)
 // Oficina 7.5 • dados fictícios, offline e sem chamada ao ChatGPT.
 const wr=await p.evaluate(()=>{
   const api=corretorANPD, t='Linha\n'.repeat(20)+'Excesso'
   const v=api.inspect('Uma tese\n\nDois argumentos')
   return [v,api.inspect(t),api.score(t,18,5),api.score('texto',1,5),api.score('',15,0),api.score('texto',20,0,true),api.score('x',21,1),api.valid({}),api.valid({oficina75:{caso:{}}})]
 })
 assert.deepEqual(wr,[{lines:2,words:4,over:false},{lines:20,words:21,over:true},17,0,0,0,null,true,false])
 await p.evaluate(()=>{for(let i=0;i<12;i++){write6(i);if(!document.querySelector('.writingReview')||!document.querySelector('.sheet75'))throw Error('oficina '+i)}write6(0)})
 const wbox=p.locator('.writingReview'), paper=p.locator('#paper6')
 await paper.fill('Um argumento.\nUma conclusão.')
 await wbox.locator('.rub75 summary').click()
 await wbox.locator('[data-i]').first().check()
 assert.match(await wbox.locator('.writingResult').innerText(),/1 de 5/)
 await wbox.locator('.score75 summary').click()
 await wbox.locator('.nc75').fill('15')
 await wbox.locator('.ne75').fill('1')
 assert.match(await wbox.locator('.result75').innerText(),/13,00/)
 await wbox.locator('.record75').click()
 await p.locator('.time75 button').first().click()
 await p.locator('.time75 button').first().click()
 await p.reload()
 await p.evaluate(()=>write6(0))
 assert.equal(await paper.inputValue(),'Um argumento.\nUma conclusão.')
 assert.equal(await wbox.locator('[data-i]').first().isChecked(),true)
 assert.match(await p.locator('.time75').innerText(),/Retomar/)
 await wbox.locator('.ai75 summary').click()
 await wbox.locator('.copy75').click()
 const ref=await p.evaluate(()=>d.oficina75['0'].ref)
 assert.ok(ref)
 assert.ok((await wbox.locator('[readonly]').inputValue()).includes('Um argumento.'))
 const report={referencia:ref,conteudo:16,erros:2,fuga:false,parecer:'Aplique <b>argumentos</b> ao tema.'}
 await wbox.locator('.ai75 textarea:not([readonly])').fill(JSON.stringify({...report,referencia:'outra'}))
 await wbox.locator('.import75').click()
 assert.match(await wbox.locator('.ai75 p[role]').innerText(),/referência/)
 await wbox.locator('.ai75 textarea:not([readonly])').fill(JSON.stringify(report))
 await wbox.locator('.import75').click()
 assert.equal(await wbox.locator('.note75').inputValue(),report.parecer)
 await wbox.locator('.rewrite75').click()
 assert.equal(await paper.inputValue(),'')
 await wbox.locator('.history75 summary').first().click()
 assert.equal(await wbox.locator('meter').count(),2)
 assert.equal(await wbox.locator('.previous75 b').count(),0)
 assert.equal(await p.evaluate(()=>corretorANPD.priority(d,key).n),12)
 await p.evaluate(async()=>{
  const copy=JSON.stringify(d)
  await restore({files:[new File([copy],'anpd.json')]})
  if(d.oficina75[0].history.length!==2)throw Error('histórico')
  page(4)
 })
 for(const name of ['LGPD','ECA Digital','Direito Digital']){
  if(name!=='LGPD')await openCourse(name)
  await p.evaluate(()=>page(4))
  await p.locator('.sheet75 textarea').fill('Novo caso')
  await wbox.locator('.record75').click()
  assert.equal(await p.evaluate(()=>d.oficina75.caso.history.at(-1).text),'Novo caso')
  for(const width of [390,820,1180]){
    await p.setViewportSize({width,height:900})
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'folha '+width)
  }
 }
 for(const name of ['Direito Digital','LGPD','ECA Digital']){
  if(name!=='Direito Digital')await openCourse(name)
  await p.evaluate(()=>{
   const api=simuladoANPD
   if(d.run)end()
   for(const n of [10,20,30,50]){
    const ids=api.select(n).map(x=>x[0])
    if(new Set(ids).size!==n||ids.some(id=>coordenadorANPD.seen(d).has(id)))throw Error('seleção '+n)
   }
   page(3);api.start(10)
   const r=d.run
   api.edit(0,bank[r.ids[0]][0]==='C'?0:1);api.edit(1,1);api.edit(2,true)
   api.edit(3,1);api.edit(0,bank[r.ids[1]][0]==='C'?1:0);api.edit(1,3)
   if($('.trapResult')||!api.valid(d)||!JSON.parse(localStorage.getItem(key)).run.sheet81[0][2])throw Error('folha')
  })
  await p.reload()
  await p.evaluate(async()=>{
   const r=d.run,n=d.history.length,api=simuladoANPD
   page(3)
   if(r.j!==1||!r.sheet81[0][2]||!$('#clock81'))throw Error('retomada')
   const bad=JSON.parse(JSON.stringify(d));bad.run.ids[1]=bad.run.ids[0]
   if(api.valid(bad))throw Error('duplicata')
   r.start81=Date.now()-900001;r.end81=r.start81+900000
   api.render();api.finish()
   if(d.run||d.history.length!==n+10||d.history.at(-10)!==1||d.history.at(-9)!==-1||!$('main').innerText.includes('0 de 10 pontos líquidos'))throw Error('encerramento')
   if(!api.valid(d)||api.select(10).some(([i])=>r.ids.includes(i)))throw Error('repetição')
   const copy=JSON.stringify(d)
   delete d.reports81
   await restore({files:[new File([copy],'simulado.json')]})
   if(!d.reports81?.length)throw Error('restauração do simulado')
  })
 }
 assert.deepEqual(errors,[])
 console.log('OK • migração, grifos, navegação, treino, notas e recarga offline',result)
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
