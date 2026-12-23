let coverDraft=null
let coverActive=-1

function coverMarks(design,interactive=false) {
  return (design?.stickers||[]).map((sticker,i)=>`<img alt="" draggable="false"
    class="coverSticker ${interactive&&i===coverActive?'coverSelected':''}"
    ${interactive?'data-cover-sticker="'+i+'"':''} src="${art(sticker.id)}"
    style="left:${100*sticker.x}%;top:${100*sticker.y}%;width:${100*sticker.size}%;transform:translate(-50%,-50%) rotate(${sticker.angle}deg)">`).join('')
}

function updateCoverLid(book) {
  const lid=$('lid'),theme=themeFor(book.skin),design=book.coverDesign
  lid.classList.toggle('diyCloth',!!design?.fabric)
  lid.style.setProperty('--cover-cloth',design?.fabric||theme.cloth)
  lid.innerHTML='<small>'+esc(design?.subtitle||theme.en)+'</small><img class="coverMain" alt="" src="'+
    (design?.photo||scenery(book.skin))+'"><h1>'+esc(design?.title||book.title)+'</h1><small>拾 页 · '+
    today().slice(0,4)+'</small><p style="color:inherit">轻点翻开</p>'+coverMarks(design)
}

function validCoverDesign(design) {
  if(design===undefined)return true
  return design&&typeof design.title==='string'&&design.title.length<=48&&
    typeof design.subtitle==='string'&&design.subtitle.length<=32&&
    (design.fabric===''||/^#[0-9a-f]{6}$/i.test(design.fabric))&&
    (design.photo===''||stickerImagePattern.test(design.photo))&&
    Array.isArray(design.stickers)&&design.stickers.length<=8&&design.stickers.every(s=>
      Number.isInteger(s.id)&&!!names[s.id]&&[s.x,s.y,s.size,s.angle].every(Number.isFinite)&&
      s.x>=0&&s.x<=1&&s.y>=0&&s.y<=1&&s.size>=.08&&s.size<=.52&&Math.abs(s.angle)<=180)
}

function openCoverDIY() {
  stopInk();closePanel()
  if(!closed)cover()
  coverDraft=clone(book.coverDesign||{title:'',subtitle:'',fabric:'',photo:'',stickers:[]})
  coverActive=-1
  popup('封面 DIY','<div id="coverDIY"></div>')
  $('modal').classList.add('coverEditor')
  renderCoverDIY()
}

function coverDIYPreview() {
  const preview=$('coverPreview')
  if(!preview)return
  const t=themeFor(book.skin)
  preview.style.setProperty('--cover-cloth',coverDraft.fabric||t.cloth)
  preview.innerHTML='<small>'+esc(coverDraft.subtitle||t.en)+'</small><img class="coverMain" alt="" src="'+
    (coverDraft.photo||scenery(book.skin))+'"><strong>'+esc(coverDraft.title||book.title)+'</strong>'+coverMarks(coverDraft,true)
}

function renderCoverDIY() {
  const theme=themeFor(book.skin)
  const options=[...new Set([...Array.from({length:6},(_,i)=>theme.set*24+i),...Array.from({length:12},(_,i)=>clothStart+decorationStart+i),...Array.from({length:8},(_,i)=>cafeStart+i)])]
  $('coverDIY').innerHTML=`<div class="coverEditorGrid"><div id="coverPreview" aria-label="封面预览"></div>
    <div class="coverFields">
      <label>封面标题<input maxlength="48" placeholder="${esc(book.title)}" value="${esc(coverDraft.title)}" oninput="editCoverValue('title',this.value)"></label>
      <label>副标题<input maxlength="32" placeholder="${esc(theme.en)}" value="${esc(coverDraft.subtitle)}" oninput="editCoverValue('subtitle',this.value)"></label>
      <div class="row"><label>封面布色 <input type="color" aria-label="封面布色" value="${coverDraft.fabric||theme.cloth}" oninput="editCoverValue('fabric',this.value)"></label>
      <button onclick="editCoverValue('fabric','');renderCoverDIY()">主题布色</button></div>
      <div class="row"><button onclick="$('coverUpload').click()">更换封面图</button>
      <button onclick="editCoverValue('photo','')">使用主题图</button></div>
      <input hidden id="coverUpload" type="file" accept="image/png,image/jpeg,image/webp" onchange="importCoverPhoto(this)">
      <div id="coverStickerTools"></div>
    </div></div>
    <h3>封面贴纸</h3><div class="coverPalette">${options.map(id=>`<button title="添加 ${esc(names[id])}" onclick="addCoverSticker(${id})"><img alt="" src="${art(id)}"></button>`).join('')}</div>
    <div class="row"><button class="primary" onclick="saveCoverDIY()">保存封面</button><button onclick="hide()">取消</button></div>`
  coverDIYPreview();updateCoverStickerTools();wireCoverPreview()
}

function editCoverValue(key,value) {
  coverDraft[key]=value
  coverDIYPreview()
}

async function importCoverPhoto(input) {
  const file=input.files[0],draft=coverDraft
  if(!file)return
  try{
    const asset=await preparePersonalSticker(file)
    if(draft===coverDraft&&$('coverPreview'))editCoverValue('photo',asset.src)
  }catch{toast('请选择 20 MB 以内的 PNG、JPEG 或 WebP 图片')}
  input.value=''
}

function addCoverSticker(id) {
  if(coverDraft.stickers.length>=8)return toast('封面最多放 8 张贴纸')
  const shift=coverDraft.stickers.length%3
  coverDraft.stickers.push({id,x:.73-shift*.17,y:.64+shift*.09,size:.24,angle:0})
  coverActive=coverDraft.stickers.length-1
  coverDIYPreview();updateCoverStickerTools()
}

function updateCoverStickerTools() {
  const sticker=coverDraft.stickers[coverActive]
  $('coverStickerTools').innerHTML=sticker?
    '<label>大小<input type="range" aria-label="封面贴纸大小" min="8" max="52" value="'+sticker.size*100+'" oninput="adjustCoverSticker(\'size\',+this.value/100)"></label>'+
    '<label>角度<input type="range" aria-label="封面贴纸角度" min="-180" max="180" value="'+sticker.angle+'" oninput="adjustCoverSticker(\'angle\',+this.value)"></label>'+
    '<button onclick="removeCoverSticker()">移除选中贴纸</button>':'<p>添加贴纸，再拖到封面上的任意位置。</p>'
}

function adjustCoverSticker(key,value) {
  coverDraft.stickers[coverActive][key]=value
  coverDIYPreview()
}

function removeCoverSticker() {
  coverDraft.stickers.splice(coverActive,1);coverActive=-1
  coverDIYPreview();updateCoverStickerTools()
}

function wireCoverPreview() {
  const preview=$('coverPreview')
  let session
  preview.onpointerdown=event=>{
    const mark=event.target.closest('[data-cover-sticker]')
    if(!mark||event.button!==0)return
    event.preventDefault()
    coverActive=Number(mark.dataset.coverSticker)
    session={id:event.pointerId,x:event.clientX,y:event.clientY,start:{...coverDraft.stickers[coverActive]}}
    preview.setPointerCapture(event.pointerId)
    coverDIYPreview();updateCoverStickerTools()
  }
  preview.onpointermove=event=>{
    if(session?.id!==event.pointerId)return
    const bounds=preview.getBoundingClientRect()
    const s=coverDraft.stickers[coverActive]
    s.x=Math.max(.04,Math.min(.96,session.start.x+(event.clientX-session.x)/bounds.width))
    s.y=Math.max(.04,Math.min(.96,session.start.y+(event.clientY-session.y)/bounds.height))
    coverDIYPreview()
  }
  preview.onpointerup=preview.onpointercancel=()=>{session=null}
}

function saveCoverDIY() {
  if(!validCoverDesign(coverDraft))return
  checkpoint();book.coverDesign=clone(coverDraft)
  hide();update();flush();toast('封面已保存')
}
