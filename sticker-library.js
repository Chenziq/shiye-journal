const librarySeries = () => series.length + 2
const stickerImagePattern = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/

function validLibrary(entries) {
  if (entries === undefined) return true
  if (!Array.isArray(entries)) return false
  const ids = new Set()
  return entries.every(entry => {
    if (!entry || typeof entry.id !== 'string' || !/^[a-z0-9]+$/.test(entry.id) || ids.has(entry.id)) return false
    ids.add(entry.id)
    return typeof entry.name === 'string' && entry.name.length <= 64 &&
      typeof entry.src === 'string' && stickerImagePattern.test(entry.src) &&
      [entry.width, entry.height].every(value => Number.isInteger(value) && value > 0 && value <= 1600)
  })
}

function openStickerLibrary() {
  seriesNo = librarySeries()
  filter = ''
  panel('art', true)
}

function renderStickerLibrary() {
  const entries = book.stickerLibrary || []
  const matching = entries.filter(entry => entry.name.toLowerCase().includes(filter.trim().toLowerCase()))
  $('gallery').innerHTML = matching.map(entry => `
    <div class="personalSticker">
      <button onclick="placePersonalSticker('${entry.id}')" data-material="personal:${entry.id}" title="贴上${esc(entry.name)}">
        <img loading="lazy" src="${entry.src}" alt=""><span>${esc(entry.name)}</span>${materialHandle}
      </button>
      <button class="stickerDetails" aria-label="管理${esc(entry.name)}" onclick="managePersonalSticker('${entry.id}')">•••</button>
    </div>`).join('') || '<p class="libraryEmpty">'+(entries.length ? '没有匹配的贴纸。' : '把自己的透明贴纸或照片加进来，点一下就能贴到纸上。')+'</p>'
}

async function preparePersonalSticker(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) throw Error()
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
    return {
      id: uid(), name: file.name.replace(/\.[^.]+$/, '').trim().slice(0, 64) || '新贴纸',
      width: canvas.width, height: canvas.height,
      src: canvas.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', .92)
    }
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function importPersonalStickers(input) {
  const files = Array.from(input.files)
  input.value = ''
  if (!files.length) return
  const owner = book
  const prepared = [], skipped = []
  for (const file of files) {
    try { prepared.push(await preparePersonalSticker(file)) }
    catch { skipped.push(file.name) }
  }
  if (book !== owner) return toast('手账已切换，请在目标手账中重新导入')
  if (prepared.length) {
    checkpoint()
    book.stickerLibrary = [...prepared, ...(book.stickerLibrary || [])]
    save()
    openStickerLibrary()
  }
  const result = prepared.length ? '已收进本册 '+prepared.length+' 张贴纸。' : ''
  if (skipped.length) {
    popup('部分图片无法导入', '<p>'+result+'支持 20 MB 以内的 PNG、JPEG、WebP。</p><ul>'+
      skipped.map(name => '<li>'+esc(name)+'</li>').join('')+'</ul>'+btn('check','知道了','hide()'))
  } else toast(result)
}

function placePersonalSticker(id, target) {
  const item = book.stickerLibrary?.find(entry => entry.id === id)
  if (!item) return
  const scale = 140 / Math.max(item.width, item.height)
  const offset = cur().items.length % 4 * 8
  insert(el('custom', target?.x??(214+offset), target?.y??(272+offset), item.width * scale, item.height * scale, 0,
    {src:item.src, captionName:item.name, shadow:false}),target)
}

function managePersonalSticker(id) {
  const item = book.stickerLibrary?.find(entry => entry.id === id)
  if (!item) return
  popup('管理贴纸', '<img class="personalPreview" src="'+item.src+'" alt=""><label>名称<input id="stickerName" maxlength="64" value="'+esc(item.name)+'"></label><div class="row">'+
    btn('check','保存名称',"renamePersonalSticker('"+id+"')",'保存名称','primary')+
    btn('trash-2','从素材库移除',"removePersonalSticker('"+id+"')")+'</div>')
}

function renamePersonalSticker(id) {
  const name = $('stickerName').value.trim()
  if (!name) return toast('请填写贴纸名称')
  const item = book.stickerLibrary.find(entry => entry.id === id)
  checkpoint()
  item.name = name
  save()
  hide()
  openStickerLibrary()
}

function removePersonalSticker(id) {
  checkpoint()
  book.stickerLibrary = book.stickerLibrary.filter(entry => entry.id !== id)
  hide()
  update()
  openStickerLibrary()
  toast('已从素材库移除，可撤销')
}
