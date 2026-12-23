let pdfJob = null

function pdfOptions() {
  popup('整本 PDF', '<p>'+esc(book.title)+' · '+book.pages.length+' 张内页</p>'+
    '<label class="exportField">纸张<select id="pdfFormat"><option value="journal">手账原比例</option><option value="a5">A5 竖版 · 留白打印</option><option value="a4">A4 竖版 · 留白打印</option></select></label>'+
    '<label class="coverToggle"><input type="checkbox" id="pdfCover" checked>包含主题封面</label>'+
    btn('download','下载 PDF','exportBookPDF()','下载 PDF','primary'))
}

async function createCoverImage(snapshot) {
  const theme = themeFor(snapshot.skin)
  const design=snapshot.coverDesign
  const picture = imageFor(design?.photo||scenery(snapshot.skin))
  await picture.decode()
  const canvas = document.createElement('canvas')
  canvas.width = 1350
  canvas.height = 1800
  const ctx = canvas.getContext('2d')
  ctx.scale(3, 3)
  ctx.fillStyle = design?.fabric||theme.cloth
  ctx.fillRect(0, 0, 450, 600)
  ctx.strokeStyle = theme.trim
  ctx.setLineDash([3, 3])
  ctx.strokeRect(12, 12, 426, 576)
  ctx.fillStyle = theme.trim
  ctx.fillRect(404, 0, 11, 600)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff5d7'
  ctx.font = '15px Georgia'
  ctx.fillText(design?.subtitle||theme.en, 211, 104, 325)
  ctx.fillRect(56, 153, 310, 228)
  const cropWidth=Math.min(picture.width,picture.height*300/218),cropHeight=cropWidth*218/300
  ctx.drawImage(picture,(picture.width-cropWidth)/2,(picture.height-cropHeight)/2,cropWidth,cropHeight,61,158,300,218)
  ctx.font = '34px Kai'
  const lines = ['']
  for (const char of (design?.title||snapshot.title)) {
    const index = lines.length - 1
    if (ctx.measureText(lines[index]+char).width > 326) lines.push(char)
    else lines[index] += char
  }
  const top = 467 - (lines.length-1)*19
  lines.forEach((line,i) => ctx.fillText(line,211,top+i*39))
  for(const sticker of design?.stickers||[]){
    const decal=imageFor(art(sticker.id))
    await decal.decode()
    const w=450*sticker.size,h=w*decal.height/decal.width
    ctx.save();ctx.translate(450*sticker.x,600*sticker.y);ctx.rotate(sticker.angle*Math.PI/180)
    ctx.drawImage(decal,-w/2,-h/2,w,h);ctx.restore()
  }
  return canvas
}

async function renderExportPage(page, themeId) {
  const stage = new K.Stage({container:document.createElement('div'), width:450, height:600})
  try {
    const layer = new K.Layer()
    stage.add(layer)
    drawPage(layer, page, false, 0, themeId, false)
    await Promise.all(layer.find('Image').map(node => node.image().decode()))
    layer.draw()
    return stage.toCanvas({pixelRatio:3})
  } finally { stage.destroy() }
}

async function appendPaper(pdf, canvas, format) {
  const sizes = {journal:[432,576], a5:[419.53,595.28], a4:[595.28,841.89]}
  const [width,height] = sizes[format]
  const margin = format === 'journal' ? 0 : 22.68
  const scale = Math.min((width-2*margin)/canvas.width,(height-2*margin)/canvas.height)
  const printWidth = canvas.width*scale, printHeight = canvas.height*scale
  const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/jpeg',.94))
  if (!blob) throw Error('无法编码内页')
  const image = await pdf.embedJpg(await blob.arrayBuffer())
  const sheet = pdf.addPage([width,height])
  sheet.drawImage(image,{x:(width-printWidth)/2,y:(height-printHeight)/2,width:printWidth,height:printHeight})
}

async function exportBookPDF() {
  if (pdfJob) return
  const snapshot = {title:book.title, skin:book.skin, coverDesign:clone(book.coverDesign),pages:clone(book.pages)}
  const includeCover = $('pdfCover').checked, format = $('pdfFormat').value
  const count = snapshot.pages.length + Number(includeCover)
  const job = new AbortController()
  pdfJob = job
  popup('正在排版', '<p id="pdfProgress" role="status"></p><progress id="pdfMeter" max="'+count+'" value="0"></progress>'+
    btn('x','取消','hide()'))
  try {
    const pdf = await PDFLib.PDFDocument.create()
    pdf.setTitle(snapshot.title)
    pdf.setCreator('拾页')
    await document.fonts.ready
    for (let i=0;i<count;i++) {
      if (job.signal.aborted) return
      $('pdfProgress').textContent = '第 '+(i+1)+' / '+count+' 页'
      const canvas = includeCover && i===0 ? await createCoverImage(snapshot) :
        await renderExportPage(snapshot.pages[i-Number(includeCover)],snapshot.skin)
      try {
        if (job.signal.aborted) return
        await appendPaper(pdf,canvas,format)
      } finally {canvas.width=canvas.height=1}
      if (job.signal.aborted) return
      $('pdfMeter').value = i+1
      await new Promise(resolve=>setTimeout(resolve,0))
    }
    const result = await pdf.save()
    if (job.signal.aborted) return
    download(new Blob([result],{type:'application/pdf'}),snapshot.title+'.pdf')
    hide()
    toast('已生成 '+count+' 页 PDF')
  } catch(error) {
    if (!job.signal.aborted) {
      hide()
      toast('PDF 生成失败，请重新打开导出面板再试一次')
      console.error(error)
    }
  } finally { if(pdfJob===job) pdfJob=null }
}
