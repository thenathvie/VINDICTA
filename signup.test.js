import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {createApp} from './worker/index.js'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
test('landing and waitlist',async t=>{
 const file=join(tmpdir(),randomUUID()+'.sqlite')
 const server=createApp(file).listen(0)
 await once(server,'listening')
 t.after(()=>server.close())
 const url='http://localhost:'+server.address().port
 const page=await (await fetch(url)).text()
 new Function(page.split('<script>')[1].split('</script>')[0])
 assert.equal((await fetch(url+'/logo.png')).status,200)
 for(const [email,status] of [['bad',400],['A@example.org',204],['a@example.org',204],['x'.repeat(1200),413]]){
  assert.equal((await fetch(url+'/join',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email})})).status,status)
 }
 const db=new DatabaseSync(file)
 assert.deepEqual(db.prepare('SELECT email FROM waitlist').all().map(row=>row.email),['a@example.org'])
 db.close()
})
