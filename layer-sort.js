function layerList() {
  if(pickedPage!==cur())resetLayerChoice()
  const rows=cur().items.slice().reverse()
  if(!rows.length)return '<p>这页还没有图层。</p>'
  const group=layerGroup(sel())
  const toolbar=layerMulti?
    '<span id="groupCount">已选 '+pickedLayers.size+' 项</span><button id="groupCreate" class="primary" '+(pickedLayers.size<2?'disabled':'')+' onclick="createLayerGroup()">编组</button><button onclick="toggleLayerMulti()">取消</button>':
    '<button id="layerMulti" onclick="toggleLayerMulti()">多选</button>'+
    (group.length?'<button onclick="ungroupLayers()">解散编组</button>':'')
  const listed=new Set()
  return '<div class="layerControls">'+toolbar+'</div>'+
    '<p class="layerHint" id="layerHint">'+(layerMulti?'点图层选择，选好后点编组。':'拖左侧手柄排序，点铅笔重命名。')+'</p>'+
    '<div id="layerStack" role="list" aria-describedby="layerHint">'+rows.map((item,row)=>{
      const index=rows.length-1-row
      const name=esc(layerName(item))
      const checked=pickedLayers.has(item.id)
      const grouped=layerGroup(item).length>0
      const selectedGroup=grouped&&group.includes(item)
      const header=grouped&&!listed.has(item.groupId)?groupHeader(item.groupId):''
      if(grouped)listed.add(item.groupId)
      if(grouped&&groupDetails(item.groupId).folded&&!layerMulti)return header
      const handle=layerMulti?
        `<button class="layerPick" aria-label="选择 ${name}" aria-pressed="${checked}" onclick="togglePickedLayer('${item.id}')"><span aria-hidden="true">✓</span></button>`:
        `<button class="layerGrip" title="拖动排序" data-layer-handle aria-label="调整 ${name} 的顺序，可用方向键"><span aria-hidden="true"></span></button>`
      return `${header}<div class="layerRow ${checked?'layerChecked':''}" role="listitem" data-layer-id="${item.id}">
        ${handle}
        <button class="list ${item.id===selected||selectedGroup?'on':''}" onclick="${layerMulti?"togglePickedLayer('"+item.id+"')":'layerAction('+index+',\'pick\')'}">
          ${layerThumbnail(item)}<span class="layerName">${name}${grouped?'<small>'+esc(groupTitle(item.groupId))+'</small>':''}</span>
        </button>
        ${layerMulti?'':btn('pencil-line','',"renameLayer('"+item.id+"')",'重命名')+
        btn(item.locked?'lock':'lock-open','','layerAction('+index+',\'locked\')',item.locked?'解锁':'锁定')+
        btn(item.hidden?'eye-off':'eye','','layerAction('+index+',\'hidden\')',item.hidden?'显示':'隐藏')}
      </div>`
    }).join('')+'</div>'
}

function reorderLayers(id, position, focusHandle=false) {
  const items=cur().items
  const from=items.findIndex(item=>item.id===id)
  const rows=Array.from($('layerStack').querySelectorAll('.layerRow'))
  const present=rows.findIndex(row=>row.dataset.layerId===id)
  if(from<0||present===position||position<0||position>=rows.length)return
  const reference=rows[position].dataset.layerId
  checkpoint()
  const [item]=items.splice(from,1)
  const anchor=items.findIndex(layer=>layer.id===reference)
  items.splice(anchor+Number(position<present),0,item)
  update()
  panel('layers',true)
  if(focusHandle) $('layerStack').querySelector('[data-layer-id="'+id+'"] .layerGrip')?.focus({preventScroll:true})
  toast('已移到第 '+(position+1)+' 层')
}

function setupLayerSort() {
  const panelNode=$('panel')
  let drag=null

  function removeDrag() {
    if(!drag)return
    cancelAnimationFrame(drag.frame)
    drag.line?.remove()
    drag.row.classList.remove('layerSource')
    panelNode.classList.remove('layerSorting')
    drag=null
  }

  function updateDropPosition() {
    if(!drag || !drag.line)return
    const view=panelNode.getBoundingClientRect()
    const stack=drag.stack.getBoundingClientRect()
    const title=panelNode.querySelector('h2').getBoundingClientRect()
    const top=Math.max(view.top,title.bottom)
    const x=drag.x,y=drag.y
    const edge=40
    if(x>=view.left && x<=view.right && y>=top && y<=view.bottom) {
      if(y<top+edge)panelNode.scrollTop-=Math.ceil((top+edge-y)/4)
      if(y>view.bottom-edge)panelNode.scrollTop+=Math.ceil((y-view.bottom+edge)/4)
    }
    const below=drag.others.findIndex(row=>{
      const rect=row.getBoundingClientRect()
      return y<rect.top+rect.height/2
    })
    drag.position=below<0?drag.others.length:below
    const anchor=below<0?drag.others.at(-1)?.getBoundingClientRect()?.bottom:
      drag.others[below].getBoundingClientRect().top
    drag.inside=x>=view.left && x<=view.right && y>=top && y<=view.bottom
    drag.line.hidden=!drag.inside
    drag.line.style.left=stack.left+'px'
    drag.line.style.width=stack.width+'px'
    drag.line.style.top=Math.min(view.bottom-4,Math.max(top,anchor??top))+'px'
    drag.frame=requestAnimationFrame(updateDropPosition)
  }

  panelNode.addEventListener('pointerdown',event=>{
    const handle=event.target.closest('[data-layer-handle]')
    if(!handle||!event.isPrimary||event.button!==0||busy)return
    const row=handle.closest('.layerRow,.groupHeader')
    const stack=row.parentElement
    const group=row.dataset.group
    const descendants=group?new Set(cur().items.filter(item=>item.groupId===group).map(item=>item.id)):null
    const rows=Array.from(stack.querySelectorAll(group?'.layerRow,.groupHeader':'.layerRow'))
      .filter(node=>!descendants?.has(node.dataset.layerId))
    if(rows.length<2)return
    handle.setPointerCapture(event.pointerId)
    drag={id:event.pointerId,row,stack,others:rows.filter(node=>node!==row),
      x:event.clientX,y:event.clientY,startY:event.clientY,page:cur()}
  })
  panelNode.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.id)return
    drag.x=event.clientX
    drag.y=event.clientY
    if(drag.line||Math.abs(event.clientY-drag.startY)<5)return
    drag.row.classList.add('layerSource')
    panelNode.classList.add('layerSorting')
    drag.line=document.createElement('div')
    drag.line.className='layerDropLine'
    document.body.append(drag.line)
    updateDropPosition()
  })
  panelNode.addEventListener('pointerup',event=>{
    if(!drag||event.pointerId!==drag.id)return
    drag.x=event.clientX
    drag.y=event.clientY
    if(drag.line){
      cancelAnimationFrame(drag.frame)
      updateDropPosition()
    }
    const drop=drag.line&&drag.inside&&drag.page===cur()&&active==='layers'
    const {row,position,others}=drag
    removeDrag()
    if(!drop)return
    if(row.dataset.group)reorderGroup(row.dataset.group,others[position]||others.at(-1),position<others.length)
    else reorderLayers(row.dataset.layerId,position)
  })
  panelNode.addEventListener('pointercancel',removeDrag)
  panelNode.addEventListener('lostpointercapture',removeDrag)
  window.addEventListener('blur',removeDrag)
  panelNode.addEventListener('keydown',event=>{
    if(!event.target.matches('[data-layer-handle]'))return
    const row=event.target.closest('.layerRow,.groupHeader')
    if(row.dataset.group){
      if(event.key!=='Home'&&event.key!=='End')return
      event.preventDefault();event.stopPropagation()
      reorderGroup(row.dataset.group,null,event.key==='Home')
      $('layerStack').querySelector('[data-group="'+row.dataset.group+'"] [data-layer-handle]')?.focus()
      return
    }
    const rows=Array.from(row.parentElement.querySelectorAll('.layerRow'))
    const index=rows.indexOf(row)
    const positions={ArrowUp:index-1,ArrowDown:index+1,Home:0,End:rows.length-1}
    if(!Object.hasOwn(positions,event.key))return
    event.preventDefault()
    event.stopPropagation()
    reorderLayers(row.dataset.layerId,positions[event.key],true)
  })
  window.addEventListener('keydown',event=>{if(event.key==='Escape')removeDrag()},true)
}
