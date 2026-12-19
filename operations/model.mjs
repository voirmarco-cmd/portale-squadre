export function extract(html) {
  const block = html.split('CHAMPIONSHIP_SNAPSHOT=')[1]?.split(';\n')[0]
  if (!block) throw Error('Snapshot non disponibile')
  const {meta, competitions} = JSON.parse(block)
  const rows = []
  for (const c of competitions) {
    const season = Number(c.edition.slice(0,4))
    const last = Math.max(...c.fixtures.map(f=>Number(f.round)||0))
    for (const f of c.fixtures) {
      const match = /^(?:lun|mar|mer|gio|ven|sab|dom) (\d+)\/(\d+)$/.exec(f.date)
      if (!match || !/^\d\d:\d\d$/.test(f.time) || f.bye || !f.home || !f.away) continue
      const [,d,m] = match
      const day = [season+(+m<7?1:0),m.padStart(2,'0'),d.padStart(2,'0')].join('-')
      const id = [c.id,f.round,f.home,f.away,day,f.time].join('|')
      const sport = c.sport==='Calcio a 5'?'C5':c.sport==='Calcio a 7'?'C7':'GAB'
      const result = String(f.result||'')
      const kind = f.resultType==='tavolino' ? (result==='0-4'?'th':'ta') :
        result==='JOLLY' ? (f.jollyBy===f.home?'jh':f.jollyBy===f.away?'ja':'unknown') :
        result==='RINV'?'r':''
      rows.push({id,day,sport,league:sport==='GAB'?'Gabbione':sport+' · '+c.category,
        competition:c.id,round:f.round,last,time:f.time,field:f.field,home:f.home,away:f.away,
        recovery:!!(f.recovery||f.recoveryOf||result==='REC'),kind,result,scoring:f.matchScorers||null})
    }
  }
  rows.sort((a,b)=>a.day.localeCompare(b.day)||a.time.localeCompare(b.time)||a.field.localeCompare(b.field,'it',{numeric:true}))
  if(new Set(rows.map(r=>r.id)).size!==rows.length) throw Error('Identità gara ambigua')
  return {meta,rows,discipline:competitions.map(c=>[c.id,c.disciplinary])}
}

export function reason(row, side, rows, edits) {
  if(row.recovery) return 'Partita di recupero'
  const team=side==='h'?row.home:row.away
  const opponent=side==='h'?row.away:row.home
  for(const other of rows){
    if(other.id===row.id || other.competition!==row.competition) continue
    const code=edits[other.id]??other.kind
    if(code!=='jh' && code!=='ja') continue
    const by=code==='jh'?other.home:other.away
    const against=code==='jh'?other.away:other.home
    if(team===by) return 'Jolly già giocato'
    if(opponent===against) return 'Avversario già destinatario di un jolly'
  }
  if(row.round>row.last-5) return 'Ultime cinque giornate'
  return ''
}

// A rematch in another round or competition is a different fixture.
// Each dated recovery replaces the earlier occurrence, even if postponed again.
export function pendingRecoveries(rows, edits={}) {
  const latest = new Map()
  for (const row of rows) {
    const key = JSON.stringify([row.competition,row.round,row.home,row.away])
    const prev = latest.get(key)
    if (!prev || (row.recovery && !prev.recovery) ||
       (row.recovery===prev.recovery && row.day+row.time>prev.day+prev.time)) latest.set(key,row)
  }
  return [...latest.values()].filter(r=>['jh','ja','unknown','r'].includes(edits[r.id]??r.kind))
    .sort((a,b)=>(a.day+a.time).localeCompare(b.day+b.time))
}
