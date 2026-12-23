const materialHandle = '<span class="materialGrip" aria-hidden="true">'+
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">'+
  [4,8,12].map(y=>'<circle cx="6" cy="'+y+'" r="1.1"/><circle cx="10" cy="'+y+'" r="1.1"/>').join('')+
  '</svg></span>'

function materialPosition(clientX,clientY) {
  const hit = document.elementFromPoint(clientX,clientY)?.closest('.sheet')
  const side = sides[hit?.id==='left'?0:1]
  if (!hit || !book.pages[side.idx]) return null
  const view=side.stage.container().getBoundingClientRect()
  return {
    index:side.idx, sheet:hit,
    x:Math.max(1,Math.min(449, (clientX-view.left)*450/view.width)),
    y:Math.max(1,Math.min(599, (clientY-view.top)*600/view.height))
  }
}

function setupMaterialDrag() {
  const panelNode = $('panel')
  let drag = null
  let preventClick = false

  function clear() {
    if (!drag) return
    drag.ghost?.remove()
    drag.target?.sheet.classList.remove('materialTarget')
    document.body.classList.remove('materialDragging','materialTouch')
    drag = null
  }

  panelNode.addEventListener('pointerdown', event=>{
    if (event.button!==0 || !event.isPrimary || active!=='art' || closed || read || busy) return
    const tile = event.target.closest('[data-material]')
    if (!tile) return
    const touch = event.pointerType!=='mouse'
    if (touch && !event.target.closest('.materialGrip')) return
    const image = tile.querySelector('img')
    if (!image?.complete || !image.naturalWidth) return
    tile.setPointerCapture(event.pointerId)
    drag = {tile, image, touch, id:event.pointerId, x:event.clientX, y:event.clientY, owner:book}
  })
  panelNode.addEventListener('dragstart',event=>event.preventDefault())

  panelNode.addEventListener('pointermove',event=>{
    if (!drag || event.pointerId!==drag.id) return
    if (!drag.ghost) {
      if (Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<5) return
      document.body.classList.add('materialDragging')
      if (drag.touch) document.body.classList.add('materialTouch')
      drag.ghost = document.createElement('div')
      drag.ghost.className = 'materialGhost'
      const preview = drag.image.cloneNode()
      preview.loading='eager'
      preview.removeAttribute('id')
      drag.ghost.append(preview)
      document.body.append(drag.ghost)
    }
    event.preventDefault()
    drag.ghost.style.left=event.clientX+'px'
    drag.ghost.style.top=event.clientY+'px'
    drag.target?.sheet.classList.remove('materialTarget')
    drag.target=materialPosition(event.clientX,event.clientY)
    drag.target?.sheet.classList.add('materialTarget')
  },{passive:false})

  panelNode.addEventListener('pointerup',event=>{
    if (!drag || event.pointerId!==drag.id) return
    const current=drag
    const target=current.ghost && current.owner===book && active==='art' && !read && !closed && !busy
      ? materialPosition(event.clientX,event.clientY) : null
    preventClick=!!current.ghost
    clear()
    if (!target) return
    target.keepDrawer=!current.touch && innerWidth>800
    const id=current.tile.dataset.material
    if (id.startsWith('personal:')) placePersonalSticker(id.slice(9), target)
    else stick(Number(id),target)
  })

  panelNode.addEventListener('pointercancel',clear)
  panelNode.addEventListener('lostpointercapture',clear)
  window.addEventListener('blur',clear)
  window.addEventListener('keydown',event=>{if(event.key==='Escape')clear()})
  document.addEventListener('pointerdown',()=>{preventClick=false},true)
  document.addEventListener('click',event=>{
    if (!preventClick || !event.detail) return
    preventClick=false
    event.preventDefault()
    event.stopImmediatePropagation()
  },true)
}
