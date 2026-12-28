// Capturas de dados fictícios para revisão visual independente.
const {chromium}=require('playwright-core')
const fs=require('node:fs')
;(async()=>{
 fs.mkdirSync('artifacts/ux98',{recursive:true})
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  for(const [width,height] of [[320,900],[507,900],[768,1024],[820,1180],[1024,768],[1180,820]])for(const colorScheme of ['light','dark']){
   const ctx=await browser.newContext({viewport:{width,height},colorScheme})
   const p=await ctx.newPage()
   await p.goto('http://127.0.0.1:8765/')
   await p.getByRole('button',{name:'Matriz do edital'}).waitFor()
   const shot=async name=>{
    await p.evaluate(()=>document.fonts.ready)
    await p.waitForTimeout(400)
    const label=name+'-'+colorScheme+'-'+width+'x'+height
    const bytes=await p.screenshot({path:'artifacts/ux98/'+label+'.jpg',type:'jpeg',quality:55})
    if(name==='administrativo-painel')console.log('UX98_IMAGE '+label+' '+bytes.toString('base64'))
   }
   await shot('inicio')
   await p.getByRole('button',{name:'Matriz do edital'}).click()
   await shot('matriz')
   await p.locator('.coverageSection summary').first().click()
   await shot('matriz-item')
   await p.locator('.subjects button').filter({hasText:'Direito Administrativo'}).click()
   const active=await p.locator('.subjects [aria-current="page"]').allTextContents()
   if(active.length!==1||!active[0].includes('Direito Administrativo'))throw Error('Seleção de disciplina incorreta: '+active)
   await shot('administrativo-painel')
   await p.getByRole('button',{name:'Continuar aula'}).click()
   await shot('administrativo-aula')
   await p.getByRole('button',{name:'Todas as aulas'}).click()
   await shot('administrativo-catalogo')
   await p.evaluate(()=>cursoAdm.enter())
   await p.locator('main').getByRole('button',{name:'Questões',exact:true}).click()
   await p.getByRole('button',{name:'Treino misto · 10'}).click()
   await p.getByRole('button',{name:'Certo',exact:true}).click()
   await shot('administrativo-questao-respondida')
   await ctx.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
