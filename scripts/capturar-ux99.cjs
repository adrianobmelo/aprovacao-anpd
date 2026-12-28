const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 fs.mkdirSync('artifacts/ux99',{recursive:true})
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  for(const [width,height] of [[320,900],[507,900],[768,1024],[820,1180],[1024,768],[1180,820]])for(const colorScheme of ['light','dark']){
   const ctx=await browser.newContext({viewport:{width,height},colorScheme})
   const p=await ctx.newPage()
   await p.goto('http://127.0.0.1:8765/')
   const shot=async name=>{
    await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400)
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Rolagem horizontal '+name)
    const label=name+'-'+colorScheme+'-'+width+'x'+height
    const bytes=await p.screenshot({path:'artifacts/ux99/'+label+'.jpg',type:'jpeg',quality:55})
    if(width===1180&&name==='cf-painel')console.log('UX99_IMAGE '+label+' '+bytes.toString('base64'))
   }
   await p.locator('.subjects button').filter({hasText:'Direito Administrativo'}).click()
   await shot('admin-painel')
   await p.locator('.subjects button').filter({hasText:'Direito Constitucional'}).click()
   assert.equal(await p.locator('.subjects [aria-current=page]').count(),1)
   const broken=await p.locator('.subjects button').filter({hasText:'Direito Constitucional'}).evaluate(b=>{
    const n=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.includes('Constitucional'))
    if(!n)return true
    const i=n.textContent.indexOf('Constitucional'),r=document.createRange()
    r.setStart(n,i);r.setEnd(n,i+'Constitucional'.length)
    return r.getClientRects().length>1
   })
   assert.equal(broken,false,'Palavra Constitucional quebrada')
   await shot('cf-painel')
   await p.locator('main').getByRole('button',{name:'Continuar aula'}).click()
   await shot('cf-aula')
   await p.locator('nav').getByRole('button',{name:'Aulas',exact:true}).click()
   await shot('cf-catalogo')
   await p.locator('nav').getByRole('button',{name:'Questões',exact:true}).click()
   await p.locator('main').getByRole('button',{name:'Questões autorais'}).click()
   await p.locator('main').getByRole('button',{name:'Certo',exact:true}).click()
   await shot('cf-questao-respondida')
   await ctx.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
