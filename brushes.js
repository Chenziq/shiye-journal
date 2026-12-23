const brushStyles={
  pen:{name:'圆珠笔',width:3,opacity:1}, pencil:{name:'铅笔',width:4,opacity:.65},
  calligraphy:{name:'毛笔',width:12,opacity:.94}, marker:{name:'荧光笔',width:22,opacity:.38},
  crayon:{name:'蜡笔',width:15,opacity:.83}, dash:{name:'虚线笔',width:3,opacity:.95}
}
const brushColors=['#263e50','#577655','#9c526b','#ba733e','#8466a5','#e7ac42']
let brush={style:'pen',width:3,opacity:1,color:'#263e50',smooth:.55}
let savedBrushes=[]
let ink=false

try {
  const settings=JSON.parse(localStorage.getItem('shiye-brushes')||'{}')
  if(knownBrush(settings.current))brush=settings.current
  if(Array.isArray(settings.presets))savedBrushes=settings.presets.filter(knownBrush).slice(0,8)
} catch {}

function knownBrush(options) {
  return options&&Object.hasOwn(brushStyles,options.style)&&
    /^#[0-9a-f]{6}$/i.test(options.color)&&
    Number.isFinite(options.width)&&options.width>=1&&options.width<=42&&
    Number.isFinite(options.opacity)&&options.opacity>=.1&&options.opacity<=1&&
    Number.isFinite(options.smooth)&&options.smooth>=0&&options.smooth<=1
}

function rememberBrush() {
  try{localStorage.setItem('shiye-brushes',JSON.stringify({current:brush,presets:savedBrushes}))}catch{}
}

function updateBrush(key,value) {
  brush[key]=value
  rememberBrush()
  const canvas=$('brushSample')
  if(!canvas)return
  const ctx=canvas.getContext('2d')
  ctx.clearRect(0,0,canvas.width,canvas.height)
  paintBrush(ctx,[18,30,31,17,52,12,72,15,91,31,113,35,137,26,159,14,177,22],brush)
  const output=$(key+'BrushValue')
  if(output)output.value=key==='width'?value:Math.round(value*100)+'%'
}

function selectBrush(style) {
  const preset=brushStyles[style]
  brush={style,width:preset.width,opacity:preset.opacity,color:brush.color,smooth:brush.smooth}
  rememberBrush()
  renderInkbar()
}

function saveBrushPreset() {
  const name=$('presetName').value.trim()
  if(!name)return toast('请填写笔刷名称')
  savedBrushes=[{...brush,name},...savedBrushes.filter(p=>p.name!==name)].slice(0,8)
  rememberBrush();hide();renderInkbar()
}

function brushPresetDialog() {
  popup('保存自定义笔刷','<label>名称<input id="presetName" maxlength="20" value="'+
    esc(brush.name||brushStyles[brush.style].name+'配方')+'"></label><div class="row">'+
    btn('check','存为预设','saveBrushPreset()','存为预设','primary')+'</div>')
  $('presetName').select()
}

function selectSavedBrush(index) {
  if(index<0||!savedBrushes[index])return
  brush={...savedBrushes[index]};rememberBrush();renderInkbar()
}

function removeSavedBrush() {
  const index=savedBrushes.findIndex(p=>p.name===brush.name)
  if(index<0)return
  savedBrushes.splice(index,1)
  delete brush.name
  rememberBrush();renderInkbar()
}

function brushPath(ctx,points,smooth) {
  ctx.beginPath()
  ctx.moveTo(points[0],points[1])
  for(let i=2;i<points.length-2;i+=2) {
    const x=points[i],y=points[i+1]
    if(smooth)ctx.quadraticCurveTo(x,y,x+(points[i+2]-x)*smooth*.5,y+(points[i+3]-y)*smooth*.5)
    else ctx.lineTo(x,y)
  }
  ctx.lineTo(points.at(-2),points.at(-1))
}

function paintBrush(ctx,points,options) {
  if(points.length<2)return
  const {style,width,opacity,color,smooth}=options
  ctx.save()
  ctx.strokeStyle=ctx.fillStyle=color
  ctx.lineJoin='round'
  ctx.lineCap=style==='marker'?'square':'round'
  ctx.lineWidth=width
  ctx.globalAlpha*=opacity
  if(style==='calligraphy'&&points.length>3){
    // One continuous filled outline keeps translucent strokes from darkening at joins.
    const left=[],right=[]
    for(let i=0;i<points.length;i+=2){
      const a=Math.max(0,i-2),b=Math.min(points.length-2,i+2)
      const dx=points[b]-points[a],dy=points[b+1]-points[a+1],length=Math.hypot(dx,dy)||1
      const progress=i/Math.max(2,points.length-2)
      const taper=.22+.78*Math.sin(Math.PI*progress)**.62
      const spread=width*taper*(.23+.27*Math.abs((dx+dy)/length/Math.SQRT2))
      const sx=-dy*spread/length,sy=dx*spread/length
      left.push(points[i]+sx,points[i+1]+sy);right.unshift(points[i]-sx,points[i+1]-sy)
    }
    brushPath(ctx,[...left,...right,left[0],left[1]],smooth);ctx.closePath();ctx.fill()
  }else if(points.length===2||Math.hypot(points[2]-points[0],points[3]-points[1])<.1&&points.length===4) {
    ctx.beginPath();ctx.arc(points[0],points[1],width/2,0,Math.PI*2);ctx.fill()
  }else if(style==='crayon'||style==='pencil'){
    const alpha=ctx.globalAlpha
    ctx.globalAlpha=alpha*.2
    brushPath(ctx,points,smooth);ctx.stroke()
    const stride=style==='crayon'?7:4
    ctx.lineWidth=style==='crayon'?width*.14:width*.16
    for(let strand=0;strand<stride;strand++){
      ctx.globalAlpha=alpha*(.17+strand/stride*.44)
      const spread=(strand/(stride-1)-.5)*width*.92
      const jitter=points.map((value,index)=>value+Math.sin(index*5.13+strand*2.39)*width*.1+(index%2?spread:-spread*.71))
      ctx.setLineDash([2+strand*1.3,2+(strand%3)*2])
      ctx.lineDashOffset=strand*3
      brushPath(ctx,jitter,smooth);ctx.stroke()
    }
  }else{
    if(style==='dash')ctx.setLineDash([width*2.7,width*2])
    brushPath(ctx,points,smooth);ctx.stroke()
  }
  ctx.restore()
}

function inkNode(item,w,h) {
  const points=item.points.map((value,index)=>value*(index%2?h:w))
  const legacy=item.brushStyle?null:new K.Line({points,tension:.25})
  return new K.Shape({
    width:w,height:h,
    sceneFunc(ctx){inkScene(ctx._context,item,w,h,points,legacy)},
    hitFunc(ctx,node){
      brushPath(ctx,points,item.brushSmooth??.55)
      ctx._context.lineWidth=Math.max(14,item.pen)
      ctx._context.lineCap='round';ctx._context.strokeStyle=node.colorKey;ctx._context.stroke()
    }
  })
}

function renderInkbar() {
  if(erasing){
    $('inkbar').innerHTML='<div class="inkControls"><div class="inkActions">'+eraserControls()+
      btn('undo-2','','undo()','撤销擦除')+btn('check','完成','stopInk()','完成','primary')+'</div>'+
      '<label class="inkSetting">大小<input aria-label="橡皮擦大小" type="range" min="4" max="80" value="'+eraserSize+
      '" oninput="eraserSize=+this.value;this.nextElementSibling.value=this.value"><output>'+eraserSize+'</output></label></div>'
    return
  }
  const sliders=[
    ['width','笔粗',1,42,1,brush.width],
    ['opacity','透明度',.1,1,.05,Math.round(brush.opacity*100)+'%'],
    ['smooth','平滑',0,1,.05,Math.round(brush.smooth*100)+'%']
  ]
  $('inkbar').innerHTML='<div class="inkControls"><div class="inkActions">'+
    '<select aria-label="选择笔刷" onchange="selectBrush(this.value)">'+Object.entries(brushStyles).map(([key,info])=>
      '<option value="'+key+'" '+(key===brush.style?'selected':'')+'>'+info.name+'</option>').join('')+'</select>'+
    '<input aria-label="画笔颜色" type="color" value="'+brush.color+'" oninput="updateBrush(\'color\',this.value)">'+
    eraserControls()+btn('undo-2','','undo()','撤销笔画')+btn('check','完成','stopInk()','完成','primary')+'</div>'+
    '<details class="inkSettings"><summary>笔刷设置</summary>'+
    '<canvas id="brushSample" width="194" height="48" aria-label="当前笔触预览"></canvas>'+
    sliders.map(([key,label,min,max,step,value])=>`<label class="inkSetting">${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${brush[key]}" oninput="updateBrush('${key}',+this.value)"><output id="${key}BrushValue">${value}</output></label>`).join('')+
    '<div class="brushSwatches">'+brushColors.map(color=>'<button aria-label="使用 '+color+'" style="--ink:'+color+'" onclick="setBrushColor(\''+color+'\')"></button>').join('')+'</div>'+
    '<div class="inkPresetRow"><select aria-label="自定义笔刷" onchange="selectSavedBrush(+this.value)"><option value="-1">自定义预设</option>'+
    savedBrushes.map((p,i)=>'<option value="'+i+'" '+(p.name===brush.name?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select>'+
    btn('plus','保存','brushPresetDialog()','保存自定义笔刷')+
    (brush.name?btn('trash-2','','removeSavedBrush()','移除预设'):'')+'</div></details></div>'
  updateBrush('color',brush.color)
}

function setBrushColor(color) {
  updateBrush('color',color)
  $('inkbar').querySelector('input[type=color]').value=color
}

function stopInk() {
  ink=false
  erasing=false
  document.body.classList.remove('inking')
  $('inkbar').innerHTML=''
  for(const area of all('.ink'))area.cancelStroke?.()
}

function startInk() {
  if(read||busy)return
  if(ink)return stopInk()
  if(closed)cover()
  closePanel();deselect()
  ink=true;document.body.classList.add('inking')
  renderInkbar()
}

function initInk() {
  $('pencil').onclick=startInk
  $('pencil').title='拿起铅笔'
  for(const [index,side] of sides.entries()){
    const area=document.createElement('canvas')
    const ctx=area.getContext('2d')
    let points=[],settings,owner,strokeId=null,frame=0,eraseSession=null
    area.width=900;area.height=1200;area.className='ink';ctx.scale(2,2)
    $(index?'right':'left').append(area)
    const coords=event=>{
      const view=area.getBoundingClientRect()
      return [(event.clientX-view.x)*450/view.width,(event.clientY-view.y)*600/view.height]
    }
    function preview() {
      frame=0;ctx.clearRect(0,0,450,600)
      if(eraseSession){
        const {x,y}=eraseSession.previous
        ctx.save();ctx.beginPath();ctx.arc(x,y,eraseSession.width/2,0,Math.PI*2)
        ctx.fillStyle='#fff5';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#544c54';ctx.stroke();ctx.restore()
        eraseSession.side.layer.batchDraw()
      }else if(points.length)paintBrush(ctx,points,settings)
    }
    area.cancelStroke=()=>{
      cancelAnimationFrame(frame)
      finishErase(eraseSession,false);eraseSession=null
      frame=0;points=[];strokeId=null
      ctx.clearRect(0,0,450,600)
    }
    area.onpointerdown=event=>{
      if(!ink||!event.isPrimary||event.button!==0||!book.pages[side.idx])return
      area.setPointerCapture(event.pointerId)
      owner=book.pages[side.idx];settings={...brush}
      strokeId=event.pointerId;points=coords(event)
      if(erasing){eraseSession=beginErase(side,owner,eraserSize);eraseAt(eraseSession,...points)}
      preview()
    }
    area.onpointermove=event=>{
      if(event.pointerId!==strokeId||points.length>=40000)return
      const [x,y]=coords(event)
      if(eraseSession){eraseAt(eraseSession,x,y);if(!frame)frame=requestAnimationFrame(preview);return}
      if(Math.hypot(x-points.at(-2),y-points.at(-1))<.85)return
      points.push(x,y)
      if(!frame)frame=requestAnimationFrame(preview)
    }
    area.onpointercancel=area.onlostpointercapture=area.cancelStroke
    area.onpointerup=event=>{
      if(event.pointerId!==strokeId||owner!==book.pages[side.idx]||!ink)return area.cancelStroke()
      if(eraseSession){
        at=side.idx
        finishErase(eraseSession,true);eraseSession=null
        area.cancelStroke()
        return
      }
      if(points.length===2)points.push(points[0]+.01,points[1]+.01)
      const xs=points.filter((_,i)=>!(i%2)),ys=points.filter((_,i)=>i%2)
      const x=Math.min(...xs)-2,y=Math.min(...ys)-2
      const w=Math.max(...xs)-x+2,h=Math.max(...ys)-y+2
      checkpoint();at=side.idx
      owner.items.push(el('ink',x+w/2,y+h/2,w,h,0,{
        points:points.map((n,i)=>i%2?(n-y)/h:(n-x)/w),pen:settings.width,color:settings.color,
        opacity:settings.opacity,brushStyle:settings.style,brushSmooth:settings.smooth
      }))
      area.cancelStroke()
      update()
    }
  }
}
