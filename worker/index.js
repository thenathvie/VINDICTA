import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

export function createApp(filename) {
  const db = new DatabaseSync(filename)
  db.exec('CREATE TABLE IF NOT EXISTS waitlist(email TEXT PRIMARY KEY, joined TEXT DEFAULT CURRENT_TIMESTAMP)')
  const register = db.prepare('INSERT OR IGNORE INTO waitlist(email) VALUES (?)')
  const assets = new Map([
    ['/', ['text/html; charset=utf-8',readFileSync(new URL('../public/index.html',import.meta.url))]],
    ['/logo.png',['image/png',readFileSync(new URL('../public/logo.png',import.meta.url))]]
  ])
  const server = createServer(async (req,res)=>{
    const end = status=>res.writeHead(status).end()
    const path=req.url.split('?')[0]
    if(req.method==='GET' && assets.has(path)){
      const [type,data]=assets.get(path)
      return res.writeHead(200,{'Content-Type':type}).end(data)
    }
    if(path!=='/join'||req.method!=='POST')return end(404)
    if(req.headers['content-type']?.split(';')[0]!=='application/json')return end(415)
    let email
    try {
      let body=''
      req.setEncoding('utf8')
      for await(const chunk of req){
        body+=chunk
        if(body.length>1024)return end(413)
      }
      email=JSON.parse(body).email.trim().toLowerCase()
      if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return end(400)
    } catch {return end(400)}
    try {register.run(email)} catch {return end(503)}
    end(204)
  })
  server.on('close',()=>db.close())
  return server
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  createApp(process.env.DB_PATH||'waitlist.sqlite').listen(Number(process.env.PORT||3000))
}
