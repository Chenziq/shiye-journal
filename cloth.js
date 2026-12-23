const clothStart = names.length
const clothSeries = series.length
const clothPaperStart = 6
const clothPaperNames = ['玫瑰细格','鼠尾草叶笺','雾蓝床单','杏仁纱边','紫藤洇彩','薄荷布袋']
series.push('布纹手作')
names.push(...clothStickers.map(sticker => '布纹手作 '+sticker.name))

function clothSticker(id) {
  return Number.isInteger(id) ? clothStickers[id-clothStart] : undefined
}

function clothElement(index, x, y, width, rotation=0, caption) {
  const asset = clothStickers[index]
  const props = {a:clothStart+index, shadow:index<13||(index>=24&&index<30)||(index>=36&&index<42)}
  if (caption) Object.assign(props,{caption, color:'#694b52'})
  return el('art',x,y,width,width*asset.height/asset.width,rotation,props)
}

function clothPaperOptions() {
  return '<h3>布纹手作</h3><div class="grid clothPapers">'+clothPaperNames.map((name,index)=>{
    const id=clothPaperStart+index
    return '<button title="'+name+'" aria-pressed="'+(cur().paper===id)+'" onclick="paperSet('+id+')">'+
      '<img src="'+clothPapers[index]+'" alt=""><span>'+name+'</span></button>'
  }).join('')+'</div>'
}

function clothTemplate() {
  return page('布纹拼贴',[
    clothElement(8,225,234,300,-8),
    photo(221,233,272,207,2),
    clothElement(13,227,129,145,-4),
    clothElement(3,326,318,83,8),
    clothElement(12,101,440,110,-10),
    clothElement(18,265,385,175,3,'周末小记'),
    txt('今天想留住的小事',244,450,23,257,0,{font:7,color:'#695c64',align:'center'}),
    txt('把这一刻贴进手账里。',240,486,17,256,-1,{color:'#747168',align:'center'}),
    clothElement(4,355,504,83,11),
    clothElement(0,128,505,70,-11),
    clothElement(15,206,548,132,0)
  ],clothPaperStart)
}

const clothThemeId = collections.length
const clothThemePaper = clothPaperStart+1
collections.push({
  id:clothThemeId, name:'布纹手作', en:'PATCHWORK JOURNAL', set:clothSeries,
  accent:'#626d58', cloth:'#8e7968', trim:'#c69399', paper:'#faf4e6', soft:'#e8eadd',
  desc:'拼布封套 · 亚麻桌面', title:'我的布纹手账'
})

const clothGroups = [
  {name:'全部', from:0, to:clothStickers.length},
  {name:'撕边纸', from:24, to:30},
  {name:'缝线', from:30, to:36},
  {name:'布贴', from:36, to:42},
  {name:'箭头', from:arrowStart, to:decorationStart},
  {name:'布艺小物', from:decorationStart, to:clothStickers.length}
]
let clothGroup = 0

function chooseClothGroup(index) {
  clothGroup = index
  filter = ''
  panel('art', true)
}

function clothAssetIds() {
  const {from,to} = clothGroups[clothGroup]
  return Array.from({length:to-from},(_,index)=>clothStart+from+index)
}

function clothGroupButtons() {
  if (seriesNo !== clothSeries) return ''
  return '<div class="clothGroups" aria-label="布纹素材分类">'+clothGroups.map((group,index)=>
    '<button aria-pressed="'+(index===clothGroup)+'" onclick="chooseClothGroup('+index+')">'+group.name+'</button>'
  ).join('')+'</div>'
}

function clothEdition() {
  const first = page('拼布小记',[
    clothElement(25,204,238,298,-8),
    clothElement(37,117,245,141,-14),
    clothElement(24,223,236,253,5),
    photo(226,219,219,162,-4,'print6'),
    clothElement(30,222,140,182,4),
    clothElement(41,337,299,84,11),
    txt('针线盒里的春天',223,74,34,351,-4,{font:7,color:'#655749',align:'center'}),
    clothElement(31,275,317,165,3),
    clothElement(40,115,397,122,-7),
    clothElement(18,242,395,162,6,'从布片开始'),
    txt('攒下几块旧布，拼一片春天。',232,475,19,345,0,{color:'#616655',align:'center'}),
    clothElement(4,346,501,93,7),
    clothElement(15,175,528,151,-5)
  ],clothPaperStart+3)
  const second = page('一针一线',[
    clothElement(29,235,249,308,5),
    clothElement(27,221,293,294,-3),
    clothElement(34,176,271,237,0),
    txt('一针一线',228,106,40,322,0,{font:6,color:'#6d5860',align:'center'}),
    txt('翻出一袋旧布头。\n把洗白的蓝布剪成小兜，\n缝上两颗纽扣。',236,261,22,275,0,{font:0,line:1.68,color:'#4f5b54',align:'center'}),
    clothElement(39,326,367,122,-8),
    clothElement(35,210,423,216,-4),
    clothElement(38,129,449,101,12),
    clothElement(5,306,499,58,-13),
    clothElement(21,225,503,142,3,'慢慢缝')
  ],clothPaperStart+2)
  return {...newbook('我的布纹手账',[first,second,clothTemplate(),page('空白页',[],clothThemePaper)]),skin:clothThemeId}
}

function moveClothLayer(toFront) {
  const item=sel()
  const layers=cur().items
  const index=layers.indexOf(item)
  if (index<0 || (toFront ? index===layers.length-1 : index===0)) return
  checkpoint()
  layers.splice(index,1)
  if (toFront) layers.push(item)
  else layers.unshift(item)
  update()
}
