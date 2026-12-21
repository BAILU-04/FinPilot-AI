type Brief = {
  name: string
  type: string
  audience: string
  message: string
  source: string
  format: number
}
type Draft = Brief & {
  headline: string
  caption: string
  copy: string
  palette: number
  scale: number
  sun: boolean
  birds: boolean
  story: string[]
}
const paletteNames = ['青屿', '落霞', '晴空']
const palettes = [
  ['#d2f3e6', '#fffae5', '#ffc077', '#064b46', '#9edace', '#68beaf', '#33a698', '#087f78', '#035658'],
  ['#ffdbc3', '#fff2d5', '#fc9570', '#772e2b', '#fcc9a0', '#f5a081', '#dc7267', '#b74f52', '#74323e'],
  ['#cfe5fc', '#fef7e6', '#ffc880', '#163758', '#a3ccee', '#78b6df', '#498fcb', '#266ba5', '#173f79'],
]
const formats = ['竖版海报 · 3:4', '方形配图 · 1:1', '竖屏封面 · 9:16']
const heights = [1440, 1080, 1920]
const sail = new Image()
sail.src = 'assets/sail.png'
const grain = document.createElement('canvas')
grain.width = grain.height = 240
const noise = grain.getContext('2d')!
const pixels = noise.createImageData(240, 240)
let seed = 149
for (let i = 0; i < pixels.data.length; i += 4) {
  seed = (seed * 16807) % 2147483647
  const v = seed % 256
  pixels.data.set([v, v, v, 19], i)
}
noise.putImageData(pixels, 0, 0)

function drawPoster(canvas: HTMLCanvasElement, draft: Draft, width = 1080) {
  const h = heights[draft.format],
    colors = palettes[draft.palette]
  canvas.width = width
  canvas.height = (width * h) / 1080
  const c = canvas.getContext('2d')!
  c.scale(width / 1080, width / 1080)
  const sky = c.createLinearGradient(0, 0, 0, h * 0.7)
  sky.addColorStop(0, colors[0])
  sky.addColorStop(1, colors[1])
  c.fillStyle = sky
  c.fillRect(0, 0, 1080, h)
  const square = draft.format === 1,
    tall = draft.format === 2
  const baseline = h * 0.78
  const f = square ? 0.82 : tall ? 1.16 : 1
  function circle(x: number, y: number, r: number, color: string) {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }
  const font = 'system-ui,"PingFang SC","Microsoft YaHei",sans-serif'
  function textLine(t: string, x: number, y: number, size: number, color: string, weight = 600, max = 940) {
    c.fillStyle = color
    c.font = weight + ' ' + size + 'px ' + font
    c.fillText(t, x, y, max)
  }
  if (draft.sun) {
    circle(848, h * 0.267, 111 * f, colors[2])
    c.save()
    c.strokeStyle = '#fff9'
    c.lineWidth = 3
    c.beginPath()
    c.arc(848, h * 0.267, 128 * f, -0.6, 3.7)
    c.stroke()
    c.restore()
  }
  if (draft.birds) {
    c.save()
    c.strokeStyle = colors[3]
    c.lineCap = 'round'
    for (const [x, y, s] of [
      [726, 0.34, 1],
      [800, 0.385, 0.68],
      [917, 0.36, 0.49],
    ]) {
      c.lineWidth = 6 * s
      c.beginPath()
      c.moveTo(x - 32 * s, h * y - 5 * s)
      c.quadraticCurveTo(x - 10 * s, h * y - 8 * s, x, h * y + 9 * s)
      c.quadraticCurveTo(x + 4 * s, h * y - 13 * s, x + 30 * s, h * y - 19 * s)
      c.stroke()
    }
    c.restore()
  }
  c.save()
  c.fillStyle = colors[3]
  for (let i = 0; i < 3; i++) {
    c.beginPath()
    c.ellipse(80 + i * 13, 81, 5, 13 + i * 4, 0.43, 0, Math.PI * 2)
    c.fill()
  }
  c.restore()
  textLine('屿见课堂', 127, 94, 32, colors[3], 650)
  textLine(draft.type + '   /   01', 795, 92, 24, colors[3], 550, 207)
  const lines = draft.headline.split('\n').filter(Boolean)
  if (!lines.length) lines.push('')
  const size = (lines.length === 1 ? 106 : 117) * Math.min(1, f)
  lines
    .slice(0, 2)
    .forEach((l, i) =>
      textLine(
        l,
        66,
        92 + f * 73 + size * 0.9 + i * size * 1.08,
        size,
        colors[3],
        850,
        draft.sun ? 610 : 925,
      ),
    )
  textLine(
    draft.caption,
    73,
    92 + f * 145 + size * 0.9 + (lines.length - 1) * size * 1.08,
    31 * f,
    colors[3],
    500,
    620,
  )
  function layer(d: string, color: string, shine = false) {
    c.save()
    c.translate(0, baseline)
    c.scale(1, f)
    const path = new Path2D(d + ' L1150 960 H-60 Z')
    c.shadowColor = '#0b405626'
    c.shadowOffsetY = -6
    c.shadowBlur = 21
    c.fillStyle = color
    c.fill(path)
    c.shadowColor = 'transparent'
    if (shine) {
      c.strokeStyle = '#ffffffaa'
      c.lineWidth = 4
      c.stroke(path)
    }
    c.restore()
  }
  layer('M-40 -348 Q140 -403 332 -288 T721 -239 Q915 -331 1120 -399', colors[4])
  layer('M-30 -253 C370 -412 430 -38 750 -172 Q1030 -273 1130 -261', colors[5], true)
  layer('M-40 -132 C196 -257 396 -82 614 -91 S880 -235 1140 -176', colors[6], true)
  c.save()
  c.translate(0, baseline)
  c.scale(1, f)
  c.strokeStyle = '#ffffff6b'
  c.lineWidth = 3
  for (let j = 0; j < 7; j++) {
    c.beginPath()
    c.moveTo(-25, -90 + j * 15)
    c.bezierCurveTo(172, -225 + j * 18, 352, -4 + j * 11, 618, -61 + j * 9)
    c.stroke()
  }
  c.restore()
  if (sail.naturalWidth) {
    const w = ((tall ? 655 : square ? 450 : 580) * draft.scale) / 100
    const boatH = (w * sail.naturalHeight) / sail.naturalWidth
    c.save()
    c.shadowColor = '#153f4933'
    c.shadowOffsetY = 14
    c.shadowBlur = 19
    c.drawImage(sail, 668 - w / 2, baseline + 30 - boatH, w, boatH)
    c.restore()
  }
  layer('M-40 16 C170 -138 450 83 686 -9 C850 -70 975 -61 1150 -16', colors[7], true)
  layer('M-40 103 C221 -32 439 245 824 80 Q964 23 1130 55', colors[8], true)
  c.save()
  c.strokeStyle = '#ffffff40'
  c.lineWidth = 2
  for (let j = 0; j < 6; j++) {
    c.beginPath()
    c.moveTo(-30, baseline + (145 + j * 16) * f)
    c.bezierCurveTo(
      246,
      baseline + (-30 + j * 17) * f,
      578,
      baseline + (346 + j * 18) * f,
      1110,
      baseline + (110 + j * 16) * f,
    )
    c.stroke()
  }
  c.restore()
  c.fillStyle = c.createPattern(grain, 'repeat')!
  c.fillRect(0, 0, 1080, h)
  textLine('FINPILOT   /   STUDIO', 72, h - 56, 22, '#fff', 650)
  textLine('虚构素材  ·  仅作演示', 786, h - 56, 23, '#fff', 500, 226)
}
