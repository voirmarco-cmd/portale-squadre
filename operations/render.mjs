import {readFileSync} from 'node:fs'
import {extract,reason} from './model.mjs'
export function panel(nonce,online=true){
 const template=readFileSync('operations/panel.html','utf8')
 const snapshot=extract(readFileSync('index.html','utf8'))
 return template.replaceAll('NONCE',nonce)
  .replace('<!--LOGOUT-->',online?'<form method="post"><button name="mode" value="logout">Esci</button></form>':'')
  .replace('REASON_HERE',()=>reason.toString())
  .replace('DATA_HERE',()=>JSON.stringify(snapshot).replaceAll('<','\\u003c'))
}
