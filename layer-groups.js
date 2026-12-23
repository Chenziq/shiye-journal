let layerMulti=false
let pickedLayers=new Set()
let pickedPage=null

function resetLayerChoice() {
  layerMulti=false
  pickedLayers.clear()
  pickedPage=null
}

function layerName(item) {
  return item.layerName||item.text||item.captionName||names[item.a]||
    ({photo:'照片',line:'笔画',ink:'手绘',mat:'底卡'})[item.kind]||'压花'
}

const strokeThumbnails=new WeakMap()
function strokeThumbnail(item) {
  const key=[item.w,item.h,item.pen,item.color,item.brushStyle,item.brushSmooth,item.eraseMasks?.length].join('/')
  const cached=strokeThumbnails.get(item)
  if(cached?.key===key)return cached.src
  const canvas=document.createElement('canvas')
  canvas.width=88;canvas.height=70
  const ctx=canvas.getContext('2d')
  const scale=Math.min(74/Math.max(1,item.w),56/Math.max(1,item.h))
  const points=item.points.map((point,index)=>index%2?
    35+(point-.5)*item.h*scale:44+(point-.5)*item.w*scale)
  paintBrush(ctx,points,{style:item.brushStyle||'pen',width:Math.max(2,Math.min(12,item.pen*scale)),
    opacity:.95,color:item.color,smooth:item.brushSmooth??.55})
  if(item.eraseMasks?.length){
    ctx.save();ctx.translate(44-item.w*scale/2,35-item.h*scale/2)
    applyInkMasks(ctx,item.eraseMasks,item.w*scale,item.h*scale)
    ctx.restore()
  }
  const src=canvas.toDataURL()
  strokeThumbnails.set(item,{key,src})
  return src
}

function layerThumbnail(item) {
  const source=item.kind==='ink'?strokeThumbnail(item):item.kind==='art'?art(item.a,item.color,item.w/item.h):
    item.kind==='photo'||item.kind==='custom'?pictureSource(item.src):''
  if(source)return '<img class="layerThumbnail" alt="" loading="lazy" src="'+esc(source)+'">'
  const color=/^#[0-9a-f]{6}$/i.test(item.color||'')?item.color:'var(--accent)'
  const shape=item.kind==='text'?esc((item.text||'字').trim().slice(0,2)):item.kind==='ink'?'〰':item.kind==='photo'?'▧':'▰'
  return '<span class="layerThumbnail layerSymbol" style="color:'+color+'" aria-hidden="true">'+shape+'</span>'
}

function renameLayer(id) {
  const item=cur().items.find(layer=>layer.id===id)
  if(!item)return
  const owner=cur()
  popup('重命名图层','<form id="renameLayerForm"><label>图层名称<input id="layerNameInput" maxlength="48" value="'+
    esc(item.layerName||layerName(item).slice(0,48))+'" placeholder="留空使用默认名称"></label>'+
    '<div class="row"><button type="submit" class="primary">保存名称</button></div></form>')
  $('renameLayerForm').onsubmit=event=>{
    event.preventDefault()
    if(cur()!==owner)return hide()
    const name=$('layerNameInput').value.trim()
    checkpoint()
    if(name)item.layerName=name
    else delete item.layerName
    hide()
    update()
    panel('layers',true)
  }
  $('layerNameInput').focus()
  $('layerNameInput').select()
}

function layerGroup(item,page=cur()) {
  if(!item?.groupId)return []
  const members=page.items.filter(layer=>layer.groupId===item.groupId)
  return members.length>1?members:[]
}

function toggleLayerMulti() {
  if(layerMulti)resetLayerChoice()
  else {
    layerMulti=true
    pickedPage=cur()
    pickedLayers=new Set(layerGroup(sel()).map(item=>item.id))
    if(!pickedLayers.size&&sel())pickedLayers.add(sel().id)
  }
  panel('layers',true)
}

function togglePickedLayer(id) {
  if(pickedPage!==cur())return
  const item=cur().items.find(layer=>layer.id===id)
  if(!item)return
  const members=layerGroup(item)
  const ids=members.length?members.map(layer=>layer.id):[id]
  const add=!ids.every(value=>pickedLayers.has(value))
  for(const value of ids)add?pickedLayers.add(value):pickedLayers.delete(value)
  const stack=$('layerStack')
  for(const row of stack.children) {
    if(!row.dataset.layerId)continue
    const checked=pickedLayers.has(row.dataset.layerId)
    row.classList.toggle('layerChecked',checked)
    row.querySelector('.layerPick').setAttribute('aria-pressed',checked)
  }
  $('groupCount').textContent='已选 '+pickedLayers.size+' 项'
  $('groupCreate').disabled=pickedLayers.size<2
}

function createLayerGroup() {
  if(!layerMulti||pickedPage!==cur())return
  const members=cur().items.filter(item=>pickedLayers.has(item.id))
  if(members.length<2)return
  if(members.some(item=>item.locked||groupLocked(item.groupId)))return toast('请先解锁要编组的图层')
  checkpoint()
  const groupId=uid()
  cur().groups??={}
  const existing=new Set(activeGroupItems().map(groupTitle))
  let serial=1
  while(existing.has('编组 '+serial))serial++
  const oldGroups=members.map(item=>item.groupId)
  cur().groups[groupId]={name:'编组 '+serial,folded:false}
  for(const id of oldGroups)delete cur().groups[id]
  members.forEach(item=>item.groupId=groupId)
  selected=members.find(item=>!item.hidden)?.id||''
  resetLayerChoice()
  update()
  panel('layers',true)
  toast('已编组 '+members.length+' 个图层')
}

function ungroupLayers() {
  const members=layerGroup(sel())
  if(!members.length)return
  checkpoint()
  if(cur().groups)delete cur().groups[members[0].groupId]
  members.forEach(item=>delete item.groupId)
  resetLayerChoice()
  update()
  if(active==='layers')panel('layers',true)
  toast('已解散编组')
}

function shiftLayerGroup(dx,dy) {
  const members=layerGroup(sel())
  if(!members.length||(groupLocked(sel()?.groupId)||members.some(item=>item.locked)))return
  checkpoint()
  for(const item of members){item.x+=dx;item.y+=dy}
  update()
}

function beginGroupDrag(g,item,index,event) {
  if(event.type!=='dragstart')return
  const p=book.pages[index]
  const members=layerGroup(item,p)
  if(!members.length)return
  const stage=sides.find(side=>side.idx===index)
  g.groupDrag={
    x:item.x,y:item.y,
    members:members.map(member=>({item:member,node:stage.layer.findOne('#'+member.id),x:member.x,y:member.y}))
  }
}

function previewGroupDrag(g) {
  const drag=g.groupDrag
  if(!drag)return
  const x=Math.max(5,Math.min(445,g.x())),y=Math.max(5,Math.min(595,g.y()))
  const dx=x-drag.x,dy=y-drag.y
  for(const entry of drag.members)entry.node?.position({x:entry.x+dx,y:entry.y+dy})
  g.getLayer().findOne('Transformer')?.forceUpdate()
}

function finishGroupDrag(g) {
  const drag=g.groupDrag
  if(!drag)return false
  const dx=g.x()-drag.x,dy=g.y()-drag.y
  for(const entry of drag.members){entry.item.x=entry.x+dx;entry.item.y=entry.y+dy}
  g.groupDrag=null
  update()
  return true
}

function groupDetails(id) {
  return Object.hasOwn(cur().groups||{},id)?cur().groups[id]:{}
}

function groupTitle(id) {
  return groupDetails(id).name||'编组'
}

function activeGroupItems() {
  return [...new Set(cur().items.filter(item=>layerGroup(item).length).map(item=>item.groupId))]
}

function groupHeader(id) {
  const members=cur().items.filter(item=>item.groupId===id)
  const folded=!!groupDetails(id).folded
  const label=esc(groupTitle(id))
  return `<div class="groupHeader ${sel()?.groupId===id?'activeGroup':''}" data-group="${id}">
    <button class="layerGrip" title="拖动整组排序" data-layer-handle aria-label="拖动 ${label} 整组排序"><span aria-hidden="true"></span></button>
    <button aria-label="${folded?'展开':'折叠'} ${label}" aria-expanded="${!folded}" onclick="toggleGroupFold('${id}')">${icon(folded?'chevron-right':'chevron-down',17)}</button>
    <button class="groupLabel" onclick="selectGroup('${id}')"><strong>${label}</strong><small>${members.length} 项</small></button>
    ${btn('copy','',"duplicateLayerGroup('"+id+"')",'复制整组')}
    ${btn(groupLocked(id)?'lock':'lock-open','',"setGroupLock('"+id+"')",groupLocked(id)?'解锁整组':'锁定整组')}
    ${btn('pencil-line','',"renameGroup('"+id+"')",'重命名编组')}
  </div>`
}

function selectGroup(id) {
  const item=cur().items.find(layer=>layer.groupId===id&&!layer.hidden)
  if(!item)return toast('组内图层均已隐藏')
  if(layerMulti)return togglePickedLayer(item.id)
  selected=item.id;mark();panel('layers',true)
}

function toggleGroupFold(id) {
  cur().groups??={}
  cur().groups[id]={...groupDetails(id),folded:!groupDetails(id).folded}
  save();panel('layers',true)
}

function renameGroup(id) {
  const owner=cur()
  popup('重命名编组','<form id="groupRenameForm"><label>组名称<input id="groupName" maxlength="48" value="'+esc(groupTitle(id))+'"></label>'+
    '<div class="row"><button class="primary" type="submit">保存名称</button></div></form>')
  $('groupRenameForm').onsubmit=event=>{
    event.preventDefault()
    if(owner!==cur())return hide()
    checkpoint()
    owner.groups??={}
    owner.groups[id]={...groupDetails(id),name:$('groupName').value.trim()||'编组'}
    hide();update();panel('layers',true)
  }
  $('groupName').select()
}

function transformGroupItems(members,from,to,scale,angle) {
  const radians=angle*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians)
  for(const item of members){
    const x=(item.x-from.x)*scale,y=(item.y-from.y)*scale
    item.x=to.x+x*cos-y*sin
    item.y=to.y+x*sin+y*cos
    item.r=((item.r+angle+540)%360+360)%360-180
    item.w*=scale
    if(item.kind==='text'){item.size*=scale;if(item.spacing)item.spacing*=scale}
    else item.h*=scale
    if(item.kind==='ink')item.pen*=scale
    if(item.kind==='line')item.lineScale=(item.lineScale??1)*scale
    if(item.kind==='photo')item.frameUnit=(item.frameUnit??9)*scale
  }
}

function wireGroupTransformer(transformer,members,nodes,canTransform) {
  if(!canTransform||!nodes.length)return
  let origin
  const anchor=nodes[0]
  transformer.on('transformstart',()=>{
    const item=members.find(member=>member.id===anchor.id())
    origin={x:anchor.x(),y:anchor.y(),r:anchor.rotation(),sx:anchor.scaleX(),item}
  })
  transformer.on('transformend',()=>{
    if(!origin)return
    const scale=anchor.scaleX()/origin.sx,angle=anchor.rotation()-origin.r
    if(Number.isFinite(scale)&&scale>0){
      checkpoint()
      transformGroupItems(members,origin,anchor.position(),scale,angle)
      // Konva finishes dispatching the transform event to every group member first.
      queueMicrotask(update)
    }
    origin=null
  })
}

function groupTransformOptions() {
  const group=layerGroup(sel())
  if(!group.length)return
  if(groupLocked(sel()?.groupId)||group.some(item=>item.locked))return toast('请先解锁组内图层')
  closePanel()
  popup('变换 · '+esc(groupTitle(sel().groupId)),
    '<label class="row">缩放 <input id="groupScale" type="range" min="25" max="250" value="100" oninput="this.nextElementSibling.value=this.value+\'%\'"><output>100%</output></label>'+
    '<label class="row">旋转 <input id="groupAngle" type="range" min="-180" max="180" value="0" oninput="this.nextElementSibling.value=this.value+\'°\'"><output>0°</output></label>'+
    '<div class="row">'+btn('rotate-cw','左转 90°','commitGroupTransform(1,-90)')+
    btn('rotate-cw','右转 90°','commitGroupTransform(1,90)')+'</div>'+
    btn('check','应用变换','commitGroupTransform()','应用变换','primary'))
}

function commitGroupTransform(scale=+$('groupScale').value/100,angle=+$('groupAngle').value) {
  const members=layerGroup(sel())
  if(!members.length||(groupLocked(sel()?.groupId)||members.some(item=>item.locked)))return hide()
  const side=sides.find(side=>side.idx===at)
  const boxes=members.map(item=>side.layer.findOne('#'+item.id)?.getClientRect({skipShadow:true})).filter(Boolean)
  const center=boxes.length?{
    x:(Math.min(...boxes.map(box=>box.x))+Math.max(...boxes.map(box=>box.x+box.width)))/2,
    y:(Math.min(...boxes.map(box=>box.y))+Math.max(...boxes.map(box=>box.y+box.height)))/2
  }:sel()
  if(scale!==1||angle){checkpoint();transformGroupItems(members,center,center,scale,angle);update()}
  hide()
}

function validGroups(groups) {
  return groups===undefined||(groups&&typeof groups==='object'&&!Array.isArray(groups)&&
    Object.entries(groups).every(([id,group])=>/^[a-z0-9]+$/.test(id)&&group&&
      (group.name===undefined||typeof group.name==='string'&&group.name.length<=48)&&
      (group.folded===undefined||typeof group.folded==='boolean')&&
      (group.locked===undefined||typeof group.locked==='boolean')))
}

function groupLocked(id,page=cur()) {
  return !!id&&Object.hasOwn(page.groups||{},id)&&page.groups[id].locked===true
}

function setGroupLock(id) {
  if(!id)return
  checkpoint()
  cur().groups??={}
  const locked=!groupLocked(id)
  cur().groups[id]={...groupDetails(id),locked}
  update()
  if(active==='layers')panel('layers',true)
  toast(locked?'整组已锁定':'整组已解锁')
}

function duplicateLayerGroup(id) {
  const p=cur()
  const members=p.items.filter(item=>item.groupId===id)
  if(members.length<2)return
  checkpoint()
  const copyId=uid()
  const copies=members.map(item=>({...clone(item),id:uid(),groupId:copyId,locked:false,x:item.x+16,y:item.y+16}))
  p.groups??={}
  p.groups[copyId]={name:groupTitle(id).slice(0,44)+' 副本',folded:!!groupDetails(id).folded,locked:false}
  const top=p.items.indexOf(members.at(-1))
  p.items.splice(top+1,0,...copies)
  selected=copies.find(item=>!item.hidden)?.id||''
  update()
  if(active==='layers')panel('layers',true)
  toast('已复制整组')
}

function reorderGroup(id,reference,above) {
  const items=cur().items
  const members=items.filter(item=>item.groupId===id)
  if(members.length<2)return
  const remaining=items.filter(item=>item.groupId!==id)
  let index=above?remaining.length:0
  if(reference){
    const stops=remaining.map((item,i)=>
      (reference.dataset.group?item.groupId===reference.dataset.group:item.id===reference.dataset.layerId)?i:-1
    ).filter(i=>i>=0)
    if(stops.length)index=above?stops.at(-1)+1:stops[0]
  }
  const ordered=[...remaining.slice(0,index),...members,...remaining.slice(index)]
  if(ordered.every((item,i)=>item===items[i]))return
  checkpoint()
  cur().items=ordered
  update();panel('layers',true)
  toast('已调整整组顺序')
}
