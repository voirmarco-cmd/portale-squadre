import {randomBytes, scrypt, timingSafeEqual, createHmac} from 'node:crypto'
import {promisify} from 'node:util'
import {panel} from '../operations/render.mjs'

const derive=promisify(scrypt)
const cookie='__Host-ncc-session'
const attempts=new Map()
function equal(a,b){
 const left=Buffer.from(a),right=Buffer.from(b)
 return left.length===right.length && timingSafeEqual(left,right)
}
function login(error){
 return '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Accesso riservato</title><style>body{display:grid;place-items:center;min-height:96vh;font:16px system-ui;background:#f6f5f3;color:#361520}form{background:white;padding:28px;border-radius:16px;box-shadow:0 12px 40px #50082011;border-top:4px solid #87112e;width:min(320px,74vw)}h1{font-size:24px}input,button{box-sizing:border-box;width:100%;margin:7px 0 18px;font:inherit;border:1px solid #ccc;padding:12px;border-radius:8px}button{background:#82132e;color:white;font-weight:650;cursor:pointer}</style><form method="post"><h1>Accesso riservato</h1><label>Nome utente<input required autocomplete="username" name="user" maxlength="64"></label><label>Password<input type="password" required name="password" autocomplete="current-password" maxlength="256"></label><button name="mode" value="login">Accedi</button>'+(error?'<p role="alert">'+error+'</p>':'')+'</form></html>'
}
export default async function handler(req,res){
 const {OPS_PATH:path,OPS_ACCOUNT:account,VERCEL_ENV:env}=process.env
 const send=(status,html='')=>{res.statusCode=status;res.end(html)}
 const nonce=randomBytes(18).toString('base64')
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('Vercel-CDN-Cache-Control','no-store')
 res.setHeader('Content-Type','text/html; charset=utf-8')
 res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 if(env!=='preview'||!/^\d{6}$/.test(path||'')||req.query?.slot!==path)return send(404)
 if(!['GET','POST'].includes(req.method))return send(405)
 if(req.method==='POST' && (req.headers.origin!=='https://'+req.headers.host || req.headers['content-type']?.split(';')[0]!=='application/x-www-form-urlencoded'))return send(403)
 if(!account)return send(req.method==='GET'?200:503,login('Anteprima in configurazione. Accesso non ancora attivo.').replace('<form method="post">','<form method="post"><fieldset disabled>').replace('</form>','</fieldset></form>'))
 const config=JSON.parse(account)
 if(!config.user||!config.salt||!config.hash||config.secret?.length<40)return send(503)
 const now=Date.now(),ttl=3600
 const sign=data=>createHmac('sha256',config.secret).update(req.headers.host+'|'+path+'|'+data).digest('base64url')
 const setCookie=(value,seconds)=>res.setHeader('Set-Cookie',cookie+'='+value+'; Path=/; Max-Age='+seconds+'; HttpOnly; Secure; SameSite=Strict')
 const redirect=()=>{res.setHeader('Location','/'+path);send(303)}
 if(req.method==='POST'){
  const body=typeof req.body==='string'?Object.fromEntries(new URLSearchParams(req.body)):req.body||{}
  if(body.mode==='logout'){setCookie('',0);return redirect()}
  if(body.mode!=='login'||typeof body.user!=='string'||typeof body.password!=='string'||body.password.length>256||body.user.length>64)return send(400)
  const ip=req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'local'
  for(const [key,value] of attempts)if(value.until<=now)attempts.delete(key)
  const bucket=attempts.get(ip)||{count:0,until:now+600000}
  if(++bucket.count>5||attempts.size>5000)return send(429,login('Troppi tentativi. Riprova tra dieci minuti.'))
  attempts.set(ip,bucket)
  const hash=await derive(body.password,config.salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
  if(!equal(hash.toString('hex'),config.hash)||!equal(body.user,config.user))return send(401,login('Credenziali non valide.'))
  attempts.delete(ip)
  const payload=(now+ttl*1000)+'.'+randomBytes(24).toString('base64url')
  setCookie(payload+'.'+sign(payload),ttl)
  return redirect()
 }
 const token=(req.headers.cookie||'').split(/;\s*/).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1)||''
 const parts=token.split('.')
 if(parts.length!==3||!(Number(parts[0])>now)||!equal(parts[2],sign(parts[0]+'.'+parts[1])))return send(200,login(''))
 return send(200,panel(nonce))
}
