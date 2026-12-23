const shelfView={query:'',theme:'',sort:'recent'}
const shelfIllustrations=new Map()

function shelfMeta(id) {
  return Object.hasOwn(state.shelfMeta||{},id)?state.shelfMeta[id]:{}
}

function updateShelfMeta(id,changes) {
  state.shelfMeta??={}
  state.shelfMeta[id]={...shelfMeta(id),...changes}
}

function noteBookOpened(item) {
  updateShelfMeta(item.id,{openedAt:Date.now()})
}

function bookFromShelf(id) {
  return state.books.find(item=>item.id===id)
}

function shelfArt(item) {
  if(item.coverDesign?.photo)return item.coverDesign.photo
  if(!shelfIllustrations.has(item.skin))shelfIllustrations.set(item.skin,scenery(item.skin))
  return shelfIllustrations.get(item.skin)
}

function shelfCover(item,extra='') {
  const theme=themeFor(item.skin),design=item.coverDesign
  return `<div class="shelfCover ${extra}" style="--bookcloth:${design?.fabric||theme.cloth};--booktrim:${theme.trim};--bookpaper:${theme.paper}" aria-hidden="true">
    <span class="shelfCoverCaption">${esc(design?.subtitle||theme.en)}</span>
    <img class="shelfCoverImage" alt="" loading="lazy" src="${shelfArt(item)}">
    <span class="shelfCoverTitle">${esc(design?.title||item.title)}</span>
    ${coverMarks(design)}
  </div>`
}

function shelfPosition(item) {
  const index=item===book?at:item.at
  return Math.min(item.pages.length-1,Math.max(0,index||0))+1
}

function shelf(){
  if(busy||!book)return
  stopInk();closePanel()
  const position=shelfPosition(book)
  popup('我的书架',`
    <section class="shelfContinue" aria-label="继续写">
      ${shelfCover(book,'shelfFeaturedCover')}
      <div class="shelfContinueInfo">
        <small>继续写</small><strong>${esc(book.title)}</strong>
        <div class="shelfProgress"><span style="width:${100*position/book.pages.length}%"></span></div>
        <p>第 ${position} / ${book.pages.length} 页<span class="shelfPageName"> · ${esc(book.pages[position-1]?.name||'')}</span></p>
        ${btn('book-open','回到第 '+position+' 页','openShelfBook(\''+book.id+'\')','继续写','primary')}
      </div>
    </section>
    <div class="shelfBar">
      <label class="shelfSearch">${icon('search',16)}<input id="shelfQuery" type="search" aria-label="搜索手账" placeholder="搜索手账名称"
        value="${esc(shelfView.query)}" oninput="setShelfFilter('query',this.value)"></label>
      <select id="shelfTheme" aria-label="筛选手账主题" onchange="setShelfFilter('theme',this.value)">
        <option value="">全部主题</option>${collections.map(theme=>`<option value="${theme.id}" ${shelfView.theme===String(theme.id)?'selected':''}>${theme.name}</option>`).join('')}</select>
      <select id="shelfSort" aria-label="书架排序" onchange="setShelfFilter('sort',this.value)">
        <option value="recent" ${shelfView.sort==='recent'?'selected':''}>最近打开</option>
        <option value="name" ${shelfView.sort==='name'?'selected':''}>名称排序</option>
      </select>
    </div>
    <div class="shelfCollectionHead"><span id="shelfCount" aria-live="polite"></span>
      ${btn('upload','导入备份',"$('archive').click()", '导入备份')}
      ${btn('plus','新建手账','newShelfBook()', '新建手账','primary')}</div>
    <div id="shelfGrid"></div>`)
  $('modal').classList.add('shelfModal')
  renderShelfCards()
}

function setShelfFilter(field,value) {
  shelfView[field]=value
  renderShelfCards()
}

function renderShelfCards() {
  const grid=$('shelfGrid')
  if(!grid)return
  const query=shelfView.query.trim().toLocaleLowerCase()
  const books=state.books.filter(item=>
    (shelfView.theme===''||String(item.skin)===shelfView.theme)&&
    [item.title,item.coverDesign?.title,themeFor(item.skin).name].some(label=>label?.toLocaleLowerCase().includes(query))
  )
  books.sort((a,b)=>{
    const aMeta=shelfMeta(a.id),bMeta=shelfMeta(b.id)
    const pin=Number(!!bMeta.pinned)-Number(!!aMeta.pinned)
    if(pin)return pin
    return shelfView.sort==='name'?a.title.localeCompare(b.title,'zh-CN'):
      (bMeta.openedAt||0)-(aMeta.openedAt||0)
  })
  $('shelfCount').textContent=books.length===state.books.length?
    '全部手账 · '+books.length+' 本':books.length+' / '+state.books.length+' 本'
  if(!books.length){
    grid.innerHTML='<div class="shelfEmpty"><p>没有找到符合条件的手账。</p>'+
      btn('x','清除筛选','clearShelfFilter()')+'</div>'
    return
  }
  grid.innerHTML=books.map(item=>{
    const theme=themeFor(item.skin),meta=shelfMeta(item.id),position=shelfPosition(item)
    return `<article class="shelfCard ${item===book?'shelfCurrent':''}" data-book-id="${item.id}">
      <button class="shelfOpen" aria-label="打开 ${esc(item.title)}" onclick="openShelfBook('${item.id}')">
        ${shelfCover(item)}
        <span class="shelfBookName">${esc(item.title)}</span>
        <span class="shelfBookInfo">${theme.name} · ${item.pages.length} 页</span>
        <span class="shelfBookmark">${item===book?'当前 · ':''}停在第 ${position} 页</span>
      </button>
      ${meta.pinned?'<span class="shelfPinned" title="已置顶">'+icon('pin',15)+'</span>':''}
      ${btn('ellipsis','',"shelfBookOptions('"+item.id+"')",'管理 '+item.title,'shelfManage')}
    </article>`
  }).join('')
}

function clearShelfFilter(){
  shelfView.query='';shelfView.theme=''
  $('shelfQuery').value='';$('shelfTheme').value=''
  renderShelfCards();$('shelfQuery').focus()
}

function openShelfBook(id) {
  const index=state.books.findIndex(item=>item.id===id)
  if(index<0)return
  if(state.books[index]===book){
    noteBookOpened(book)
    hide();if(closed)cover()
    else save()
    return
  }
  switchBook(index)
}

function shelfBookOptions(id) {
  const item=bookFromShelf(id)
  if(!item)return
  const pinned=!!shelfMeta(id).pinned
  popup('管理手账','<p>'+esc(item.title)+'</p>'+
    '<form id="shelfRename"><label>手账名称<input id="shelfBookName" maxlength="36" value="'+esc(item.title)+'"></label>'+
    '<div class="row"><button class="primary" type="submit">保存名称</button></div></form><div class="row">'+
    btn(pinned?'pin-off':'pin',pinned?'取消置顶':'置顶手账',"pinShelfBook('"+id+"')")+
    btn('archive','导出本册备份',"backupShelfBook('"+id+"')")+btn('arrow-left','返回书架','shelf()')+'</div>')
  $('shelfRename').onsubmit=event=>{
    event.preventDefault()
    const title=$('shelfBookName').value.trim()
    if(!title)return toast('请填写手账名称')
    if(item===book)checkpoint()
    item.title=title
    update()
    flush()
    shelf()
  }
}

function pinShelfBook(id){
  updateShelfMeta(id,{pinned:!shelfMeta(id).pinned})
  save();flush();shelf()
}

function backupShelfBook(id){
  const target=bookFromShelf(id)
  if(target)backup(target)
}

function newShelfBook(){
  popup('新建手账','<form id="newShelfBook"><label>手账名称<input id="bookname" maxlength="36" placeholder="'+today()+' 手账"></label>'+
    '<label>选择主题<select id="newBookTheme">'+collections.map(t=>'<option value="'+t.id+'" '+(t.id===book.skin?'selected':'')+'>'+t.name+'</option>').join('')+
    '</select></label><div class="row"><button type="submit" class="primary">创建手账</button>'+btn('arrow-left','返回书架','shelf()')+'</div></form>')
  $('newShelfBook').onsubmit=event=>{
    event.preventDefault()
    const theme=+$('newBookTheme').value
    const title=$('bookname').value.trim()||today()+' 手账'
    makeShelfBook(title,theme)
  }
  $('bookname').focus()
}

function makeShelfBook(title,theme){
  const item=newbook(title,[page('空白页',[],theme===clothThemeId?clothThemePaper:0)])
  item.skin=theme
  state.books.push(item)
  shelfView.query='';shelfView.theme=''
  switchBook(state.books.length-1);cover()
}
