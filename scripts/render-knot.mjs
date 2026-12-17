import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'

// Bake the original procedural artwork outside the visitor's rendering path.
function draw(size) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  canvas.width = canvas.height = size
  ctx.setTransform(size/600,0,0,size/600,size/2,size/2)
  ctx.clearRect(-300,-300,600,600)
  const {sin, cos, PI} = Math
  const tau = PI*2
  let seed = 77
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let i=0; i<260; i++) {
    const x = random()*580-290, y = random()*580-290
    ctx.fillStyle = 'rgba(83,177,255,'+random()*.8+')'
    ctx.fillRect(x,y,1.6,1.6)
    if (i%20 === 0) {
      ctx.fillRect(x-4,y,10,1)
      ctx.fillRect(x,y-4,1,10)
    }
  }
  ctx.rotate(.35)
  const count = 520, strands = 88
  const rings = Array.from({length:count}, (_,i) => {
    const t = tau*i/count
    const x = 75*(sin(t)+2*sin(2*t)), y = 75*(cos(t)-2*cos(2*t))
    const z = -sin(3*t)
    const angle = Math.atan2(-sin(t)+4*sin(2*t),cos(t)+4*cos(2*t))
    const tilt = -.58*cos(3*t)
    const radius = 51 + 9*sin(3*t+.5)
    const points = Array.from({length:strands}, (_,j) => {
      const a = tau*j/strands + t*2
      const u = radius*cos(a), v = radius*sin(a)*tilt
      return {x:x-u*sin(angle)+v*cos(angle), y:y+u*cos(angle)+v*sin(angle), light:sin(a)}
    })
    return {i,z,points}
  })
  for (const {i,z,points} of [...rings].sort((a,b)=>a.z-b.z)) {
    const next = rings[(i+1)%count].points
    points.forEach((p,j) => {
      const q = next[j]
      const hue = 207-17*z+10*cos(i*tau/count)
      const light = 53+14*z+13*p.light
      ctx.strokeStyle = `hsla(${hue},100%,${light}%,.68)`
      ctx.lineWidth = .84
      ctx.beginPath()
      ctx.moveTo(p.x,p.y)
      ctx.lineTo(q.x,q.y)
      if (i%4===0) {
        const r = points[(j+1)%strands]
        ctx.lineTo(r.x,r.y)
      }
      ctx.stroke()
      if (i%4===0 && j%2===0) {
        ctx.fillStyle = `hsl(${hue},100%,${light+14}%)`
        ctx.fillRect(p.x-1,p.y-1,1.8,1.8)
      }
    })
  }
  ctx.globalCompositeOperation = 'destination-over'
  ctx.fillStyle = '#000'
  ctx.fillRect(-600,-600,1200,1200)
  return canvas.toDataURL('image/webp', .79).split(',')[1]
}

const browser = await chromium.launch({ channel: process.env.QA_BROWSER || 'chrome' })
try {
  const page = await browser.newPage()
  for (const size of [640, 1200]) {
    const image = await page.evaluate(draw, size)
    await writeFile('src/assets/knot-' + size + '.webp', Buffer.from(image, 'base64'))
  }
} finally {
  await browser.close()
}


