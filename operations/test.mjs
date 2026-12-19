import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {extract,reason} from './model.mjs'
import {panel} from './render.mjs'
import {readFileSync} from 'node:fs'
const html=panel('test',false)
const rows=extract(readFileSync('index.html','utf8')).rows
test('Recuperi, entrambi i lati',()=>{
 const rec=rows.filter(r=>r.recovery)
 assert.ok(rec.length>0)
 for(const r of rec)for(const side of ['h','a'])assert.equal(reason(r,side,rows,{}),'Partita di recupero')
})
test('Notifica, ripristino, filtri e isolamento delle bozze',()=>{
 const ids=Object.fromEntries([...html.matchAll(/ id="(\w+)"/g)].map(m=>[m[1],{value:'',add(){},setAttribute(){},showModal(){}}]))
 const context=vm.createContext({document:{getElementById:id=>ids[id]},Option:class{},localStorage:{getItem(){},setItem(){}},confirm:()=>true})
 vm.runInContext(html.split('<script nonce="test">')[1].split('</script>')[0],context)
 const setDay=d=>{ids.date.value=d;ids.date.onchange()}
 setDay('2026-12-17')
 assert.match(ids.stats.innerHTML,/<b>4<\/b>Jolly/)
 assert.match(ids.stats.innerHTML,/<b>1<\/b>A tavolino/)
 const idx=rows.findIndex(r=>r.day==='2026-12-17'&&r.home==='CPL')
 const change=(idx,value)=>ids.games.onchange({target:{dataset:{idx},value}})
 change(idx,'th')
 assert.match(ids.stats.innerHTML,/<b>2<\/b>A tavolino/)
 ids.review.onclick()
 assert.match(ids.details.innerHTML,/Modifica di una gara/)
 ids.query.value='pinolino';ids.query.oninput()
 assert.equal((ids.games.innerHTML.match(/data-idx=/g)||[]).length,1)
 setDay('2026-12-21')
 change(rows.findIndex(r=>r.day==='2026-12-21'),'ja')
 assert.match(ids.saved.textContent,/0 modifiche/)
 setDay('2026-12-17')
 assert.match(ids.saved.textContent,/1 modifica/)
 ids.clear.onclick()
 assert.match(ids.saved.textContent,/0 modifiche/)
 assert.match(ids.stats.innerHTML,/<b>4<\/b>Jolly/)
})
import handler from '../api/entry.js'
import {randomBytes,scryptSync} from 'node:crypto'
test('Preview privata, login, sessione, origine, logout e produzione esclusa',async()=>{
 process.env.VERCEL_ENV='preview'
 process.env.OPS_PATH='101010'
 const secret=randomBytes(32).toString('hex'), salt=randomBytes(16).toString('hex'),password=randomBytes(25).toString('hex')
 const hash=scryptSync(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024}).toString('hex')
 process.env.OPS_ACCOUNT=JSON.stringify({user:'tester',secret,salt,hash})
 async function call(body,cookie='',slot='101010',origin='https://test.invalid'){
 const res={headers:{},setHeader(k,v){this.headers[k]=v},end(v){this.html=v}}
 await handler({method:body?'POST':'GET',body,headers:{cookie,origin,host:'test.invalid','content-type':'application/x-www-form-urlencoded'},query:{slot}},res)
 return res
 }
 assert.equal((await call(null,'','222222')).statusCode,404)
 assert.doesNotMatch((await call()).html,/Gestione serata/)
 const input={user:'tester',password,mode:'login'}
 assert.equal((await call(input,'','101010','https://other.invalid')).statusCode,403)
 assert.equal((await call({...input,password:'wrong'})).statusCode,401)
 const auth=await call(input)
 assert.equal(auth.statusCode,303)
 const cookie=auth.headers['Set-Cookie'].split(';')[0]
 assert.match((await call(null,cookie)).html,/Gestione serata/)
 assert.doesNotMatch((await call(null,cookie+'x')).html,/Gestione serata/)
 assert.match((await call({mode:'logout'},cookie)).headers['Set-Cookie'],/Max-Age=0/)
 process.env.VERCEL_ENV='production'
 assert.equal((await call(null,cookie)).statusCode,404)
})
test('Orario effettivo, verifica scadenza, persistenza dopo ricarica',()=>{
 const ids=Object.fromEntries([...html.matchAll(/ id="(\w+)"/g)].map(m=>[m[1],{value:'',add(){},setAttribute(){},showModal(){}}]))
 let stored
 function open(){
 const context=vm.createContext({document:{getElementById:id=>ids[id]},Option:class{},localStorage:{getItem(){return stored},setItem(k,v){stored=v}},confirm:()=>true})
 vm.runInContext(html.split('<script nonce="test">')[1].split('</script>')[0],context)
 }
 open()
 const idx=rows.findIndex(r=>r.day==='2026-12-17'&&!r.kind&&!reason(r,'h',rows,{}))
 assert.ok(idx>=0)
 ids.games.onchange({target:{dataset:{idx},value:'jh'}})
 assert.match(ids.games.innerHTML,/Indica l’orario/)
 ids.games.onchange({target:{dataset:{hour:idx},value:'13:00'}})
 assert.match(ids.games.innerHTML,/fuori termine/)
 ids.games.onchange({target:{dataset:{hour:idx},value:'12:59'}})
 open()
 ids.review.onclick()
 assert.match(ids.details.innerHTML,/richiesta 12:59/)
 assert.doesNotMatch(ids.details.innerHTML,/fuori termine/)
})
