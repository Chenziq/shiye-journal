const handwritingArrows = [
  ['弯钩向右',180,86,'M8 72 C42 75 56 19 159 20 M132 5 Q149 11 160 20 Q146 28 136 38'],
  ['弧线向左',175,88,'M164 21 Q121 3 95 42 T15 67 M39 52 L14 67 Q27 75 44 79'],
  ['回旋箭头',176,104,'M9 90 C104 96 115 47 77 39 C34 30 47 91 115 62 Q139 50 161 15 M136 19 L162 14 Q163 27 166 41'],
  ['虚线向下',80,146,'M21 10 C44 28 52 52 49 91 Q47 106 49 123','M31 103 L49 124 L66 104'],
  ['短笔斜箭头',108,93,'M10 81 C33 64 54 44 88 15 M64 17 Q74 17 89 14 L83 39'],
  ['双头标注',186,54,'M13 23 Q88 34 168 22 M35 9 L12 23 L34 38 M148 10 L169 22 L150 39'],
  ['波浪向右',186,73,'M12 44 Q34 17 56 41 T102 42 T154 38 L173 33 M154 19 L173 33 L157 50'],
  ['花星指路',162,108,'M15 79 Q41 64 52 52 M44 91 Q76 52 131 31 M110 27 L132 31 L122 49 M136 12 Q141 24 150 19 Q140 25 139 37 Q135 25 126 24 Q136 22 136 12']
]
const arrowStart = clothStickers.length
const arrowColors = ['#6a4850','#49657b','#775771','#657551','#956044','#4e504e','#647967','#ad6470']
const arrowCache = new Map()

function drawHandwritingArrow(index,color) {
  const ink = color || arrowColors[index]
  const key = index+'/'+ink
  if (arrowCache.has(key)) return arrowCache.get(key)
  const [,width,height,line,head] = handwritingArrows[index]
  const canvas = document.createElement('canvas')
  canvas.width = width*3
  canvas.height = height*3
  const context = canvas.getContext('2d')
  context.scale(3,3)
  context.lineCap = context.lineJoin = 'round'
  context.strokeStyle = ink
  const strokes = head ? [line,head] : [line]
  for (const [i,stroke] of strokes.entries()) {
    if (head && i===0) context.setLineDash([5,7])
    else context.setLineDash([])
    const path = new Path2D(stroke)
    context.lineWidth = 3.7
    context.globalAlpha = .32
    context.stroke(path)
    context.lineWidth = 2.3
    context.globalAlpha = .91
    context.stroke(path)
  }
  const source = canvas.toDataURL()
  arrowCache.set(key,source)
  return source
}

clothStickers.push(...handwritingArrows.map(([name,width,height],index)=>
  ({name,width,height,arrow:index,src:drawHandwritingArrow(index)})))
