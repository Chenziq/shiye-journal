let erasing=false
let eraserSize=26
const erasePreview=new Map()
const eraseCache=new WeakMap()

function toggleEraser() {
  erasing=!erasing
  renderInkbar()
}

function eraserControls() {
  return btn(erasing?'pen-line':'eraser',erasing?'画笔':'橡皮擦','toggleEraser()',erasing?'切回画笔':'橡皮擦')
}

function applyInkMasks(ctx,masks,w,h) {
  ctx.save()
  ctx.globalCompositeOperation='destination-out'
  ctx.globalAlpha=1
  ctx.fillStyle='#000'
  for(const [rx,ry,...points] of masks){
    ctx.beginPath()
    for(let i=0;i<points.length;i+=2){
      const x=points[i]*w,y=points[i+1]*h
      ctx.moveTo(x+rx*w,y)
      ctx.ellipse(x,y,rx*w,ry*h,0,0,Math.PI*2)
    }
    ctx.fill()
  }
  ctx.restore()
}

function inkScene(ctx,item,w,h,points,legacy) {
  const draw=context=>{
    if(legacy){
      const curve=legacy.getTensionPoints()
      context.save()
      context.lineWidth=item.pen;context.strokeStyle=item.color
      context.lineCap=context.lineJoin='round'
      context.beginPath();context.moveTo(points[0],points[1])
      if(curve.length){
        context.quadraticCurveTo(...curve.slice(0,4))
        for(let i=4;i<curve.length-2;i+=6)context.bezierCurveTo(...curve.slice(i,i+6))
        context.quadraticCurveTo(curve.at(-2),curve.at(-1),points.at(-2),points.at(-1))
      }else for(let i=2;i<points.length;i+=2)context.lineTo(points[i],points[i+1])
      context.stroke();context.restore()
    }else paintBrush(context,points,{style:item.brushStyle,width:item.pen,opacity:1,
      color:item.color,smooth:item.brushSmooth??.55})
  }
  const preview=erasePreview.get(item)
  if(!preview&&!item.eraseMasks?.length){draw(ctx);return}
  const pad=Math.ceil(item.pen+2)
  const cached=eraseCache.get(item)
  if(!preview&&cached?.masks===item.eraseMasks&&cached.w===w&&cached.h===h&&cached.pen===item.pen&&cached.color===item.color){
    ctx.drawImage(cached.canvas,-pad,-pad,w+2*pad,h+2*pad)
    return
  }
  const scale=Math.min(2,2400/Math.max(w+2*pad,h+2*pad))
  const canvas=document.createElement('canvas')
  canvas.width=Math.ceil((w+2*pad)*scale);canvas.height=Math.ceil((h+2*pad)*scale)
  const scratch=canvas.getContext('2d')
  scratch.scale(scale,scale);scratch.translate(pad,pad)
  draw(scratch)
  applyInkMasks(scratch,preview?[...(item.eraseMasks||[]),preview]:item.eraseMasks,w,h)
  if(!preview)eraseCache.set(item,{canvas,masks:item.eraseMasks,w,h,pen:item.pen,color:item.color})
  ctx.drawImage(canvas,-pad,-pad,w+2*pad,h+2*pad)
}

function lineDistanceSquared(x,y,a,b,c,d) {
  const dx=c-a,dy=d-b,length=dx*dx+dy*dy
  const t=length?Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/length)):0
  return (x-a-t*dx)**2+(y-b-t*dy)**2
}

function beginErase(side,owner,width) {
  const candidates=[]
  for(const item of owner.items){
    if(item.kind!=='ink'||item.hidden||item.locked||groupLocked(item.groupId,owner))continue
    const node=side.layer.findOne('#'+item.id)
    if(!node)continue
    candidates.push({item,transform:node.getAbsoluteTransform().copy().invert(),
      bounds:node.getClientRect({relativeTo:side.stage}),mask:[width/(2*item.w),width/(2*item.h)]})
  }
  return {width,candidates,side,previous:null}
}

function eraseAt(session,x,y) {
  const radius=session.width/2
  const previous=session.previous||{x,y}
  const steps=Math.max(1,Math.ceil(Math.hypot(x-previous.x,y-previous.y)/Math.max(1,radius*.38)))
  for(let i=1;i<=steps;i++){
    const qx=previous.x+(x-previous.x)*i/steps,qy=previous.y+(y-previous.y)*i/steps
    for(const {item,transform,bounds,mask} of session.candidates){
      if(mask.length>=10000||qx<bounds.x-radius-item.pen||qx>bounds.x+bounds.width+radius+item.pen||
        qy<bounds.y-radius-item.pen||qy>bounds.y+bounds.height+radius+item.pen)continue
      const local=transform.point({x:qx,y:qy}),points=item.points
      const limit=(radius+item.pen*.56)**2
      for(let j=2;j<points.length;j+=2){
        if(lineDistanceSquared(local.x,local.y,points[j-2]*item.w,points[j-1]*item.h,
          points[j]*item.w,points[j+1]*item.h)>limit)continue
        mask.push(local.x/item.w,local.y/item.h)
        erasePreview.set(item,mask)
        break
      }
    }
  }
  session.previous={x,y}
}

function finishErase(session,commit) {
  if(!session)return
  const affected=session.candidates.filter(entry=>entry.mask.length>2)
  if(commit&&affected.length)checkpoint()
  for(const {item,mask} of affected){
    erasePreview.delete(item)
    if(commit)item.eraseMasks=[...(item.eraseMasks||[]),mask]
  }
  if(commit&&affected.length)update()
  else session.side.layer.batchDraw()
}

function validEraseMasks(masks) {
  return Array.isArray(masks)&&masks.every(mask=>Array.isArray(mask)&&mask.length>=4&&
    !(mask.length%2)&&mask.length<=10000&&mask[0]>0&&mask[1]>0&&mask.every(Number.isFinite))
}
