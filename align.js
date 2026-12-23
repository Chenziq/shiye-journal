let alignmentEnabled=true
try{alignmentEnabled=localStorage.getItem('shiye-alignment')!=='off'}catch{}

function toggleAlignment() {
  alignmentEnabled=!alignmentEnabled
  try{localStorage.setItem('shiye-alignment',alignmentEnabled?'on':'off')}catch{}
  nav()
  toast(alignmentEnabled?'已开启参考线与吸附':'已关闭参考线与吸附')
}

function alignmentButton() {
  return '<button class="'+(alignmentEnabled?'on':'')+'" title="对齐吸附" aria-label="对齐吸附" aria-pressed="'+
    alignmentEnabled+'" onclick="toggleAlignment()">'+icon('magnet',17)+'</button>'
}

function rectStops(rect,axis) {
  const start=axis==='x'?rect.x:rect.y
  const length=axis==='x'?rect.width:rect.height
  return [start,start+length/2,start+length]
}

function beginAlignment(node,item,index) {
  const side=sides.find(s=>s.idx===index),page=book.pages[index]
  const movingItems=layerGroup(item,page)
  const moved=new Set(movingItems.length?movingItems.map(o=>o.id):[item.id])
  const targets={x:[0,24,225,426,450],y:[0,24,300,576,600]}
  const boxes=[]
  for(const o of page.items){
    if(o.hidden)continue
    const part=side.layer.findOne('#'+o.id)
    if(!part)continue
    const rect=part.getClientRect({skipShadow:true})
    if(moved.has(o.id))boxes.push(rect)
    else for(const axis of ['x','y'])targets[axis].push(...rectStops(rect,axis))
  }
  if(!boxes.length)return
  const x=Math.min(...boxes.map(r=>r.x)),y=Math.min(...boxes.map(r=>r.y))
  const bounds={x,y,width:Math.max(...boxes.map(r=>r.x+r.width))-x,height:Math.max(...boxes.map(r=>r.y+r.height))-y}
  node.alignment={origin:{x:node.x(),y:node.y()},bounds,targets,side,guides:[]}
}

function dragAlignment(node,event) {
  const data=node.alignment
  if(!data)return
  for(const guide of data.guides)guide.destroy()
  data.guides=[]
  if(!alignmentEnabled||event.altKey)return
  const dx=node.x()-data.origin.x,dy=node.y()-data.origin.y
  const coarse=event.pointerType==='touch'||event.touches||matchMedia('(pointer:coarse)').matches
  const threshold=Math.min(17,(coarse?10:6)/Math.max(.3,scale))
  const position=node.position()
  for(const axis of ['x','y']){
    const moved=rectStops(data.bounds,axis).map(position=>position+(axis==='x'?dx:dy))
    let closest=threshold,snap,delta
    for(const stop of data.targets[axis]) for(const start of moved){
      if(Math.abs(stop-start)>=closest)continue
      closest=Math.abs(stop-start);snap=stop;delta=stop-start
    }
    if(snap===undefined)continue
    position[axis]+=delta
    const guide=new K.Line({points:axis==='x'?[snap,0,snap,600]:[0,snap,450,snap],
      stroke:'#098e88',strokeWidth:Math.max(1,1.4/scale),dash:[5,4],listening:false,name:'alignmentGuide'})
    data.side.layer.add(guide);data.guides.push(guide)
  }
  node.position(position)
}

function endAlignment(node) {
  for(const guide of node.alignment?.guides||[])guide.destroy()
  node.alignment=null
}
