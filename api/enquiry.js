import { put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'

const limits = new Map()
export default async function handler(req, res) {
  res.setHeader('Cache-Control','no-store')
  if (req.method !== 'POST') return res.status(405).end()
  if (req.headers.origin !== 'https://' + req.headers.host ||
      !req.headers['content-type']?.startsWith('application/json')) return res.status(403).end()
  const b = req.body
  if (!b || b.fax || JSON.stringify(b).length > 6000) return res.status(400).end()
  const record = {}
  for (const [field,max] of Object.entries({name:100,email:254,company:120,phone:32,service:80,budget:80,message:3000})) {
    const v = b[field] ?? ''
    if (typeof v !== 'string' || v.length > max) return res.status(400).end()
    record[field] = v.trim()
  }
  if (!record.name || !record.service || !record.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) return res.status(400).end()
  const ip = req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for']
  const now = Date.now()
  for (const [key,val] of limits) if (val.until < now) limits.delete(key)
  const limit = limits.get(ip) || {count:0,until:now+600000}
  limits.set(ip,limit)
  if (++limit.count > 5) return res.status(429).end()
  try {
    record.received = new Date().toISOString()
    await put('enquiries/'+record.received.replace(/:/g,'-')+'-'+randomUUID()+'.json', JSON.stringify(record,null,2), {access:'private',contentType:'application/json'})
    return res.status(201).json({saved:true})
  } catch {
    return res.status(503).end()
  }
}
