Konva.pixelRatio=Math.max(2,window.devicePixelRatio||1)
const K=Konva, fonts=['Kai','Songti SC, serif','PingFang SC, sans-serif','Arial Rounded MT Bold, sans-serif','Georgia, Kai','Courier New, Kai','MaShanZheng, Kai','LongCang, Kai','ZhiMangXing, Kai','Xiaolai, Kai','LiuJianMaoCao, Kai'],fontNames=['霞鹜文楷','宋体','黑体','圆体','西文衬线','打字机','马善政','龙藏','志莽行','小赖字体','刘建毛草'],paperNames=['素纸','横线','点阵','方格','信笺','牛皮纸'],inks=['#283d46','#a24136','#43634b','#996736','#372e27'],today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10),clone=structuredClone
const el=(kind,x,y,w,h,r=0,o={})=>({id:uid(),kind,x,y,w,h,r,...o}),txt=(text,x,y,size,w,r=0,o={})=>el('text',x,y,w,0,r,{text,size,color:inks[0],font:0,line:1.65,...o}),piece=(a,x,y,w,r=0,o={})=>el('art',x,y,w,w*(a==='flower'||a===48?230/170:a%24===22?110/144:a%24===23?1.22:a%24===20?103/260:a%24>=18?76/210:a%24>=14?42/240:1),r,{a,...o}),photo=(x,y,w,h,r=0,src='')=>el('photo',x,y,w,h,r,{src,frame:true})
const page=(name='空白页',items=[],paper=0)=>({id:uid(),name,date:today(),paper,items}),newbook=(title,pages=[page()])=>({id:uid(),title,pages,at:0,skin:3,bin:[],fav:[],recent:[]})
function sample(){
let a=page('海岸来信',[
txt('T R A V E L   D I A R Y     /     0 1',201,59,12,325,-2,{font:5,color:'#75513b',bold:true}),
photo(212,219,346,277,-5,'sea'),piece(87,200,82,116,7,{opacity:.8}),piece(22,357,322,124,14,{opacity:.89}),
txt('A day by the sea',199,341,17,265,-5,{font:4,italic:true,align:'center'}),
piece(44,182,444,261,7),piece(15,76,419,71,-59,{opacity:.75}),piece(143,328,462,84,10),
txt('·   01   ·',225,565,12,130,0,{font:4,align:'center',color:'#95734f'})],0)
let b=page('去海边的那天',[
txt('2026. 05. 16    /    SAT',223,65,15,316,0,{font:5,color:red,bold:true}),piece(126,370,63,43,6,{color:'#bf7e29'}),
txt('去海边的那天',231,125,40,333,-2,{bold:true}),el('line',193,155,257,9,-2,{color:'#daa541'}),
txt('坐过了两站，刚好看见海。\n沿着小路走到灯塔下，\n风里有盐，阳光落在肩上。\n\n捡了一枚贝壳，\n夹在今天的日记里。',222,293,21,318,0,{line:1.91}),
piece('flower',331,438,157,23),piece(39,333,511,96,-13,{opacity:.8}),
txt('May,  by the sea.',158,479,19,193,-5,{font:4,italic:true,color:'#9d4930'}),
txt('·   02   ·',225,565,12,130,0,{font:4,align:'center',color:'#95734f'})],1)
a.date=b.date='2026-05-16'
return {...newbook('海风旅行手记',[a,b,template(1),page('自由书写',[],2)]),skin:0}
}
const templates=['空白页','今日两行','旅途票根','一周七格','咖啡店小记','观影存根','四格相簿','甜甜日常','布纹拼贴']
function template(n){
if(n===14)return cafeTemplate()
if(n>=9)return makeClothLayout(n-9)
if(n===8)return clothTemplate();if(n===7)return sweetTemplate();if(!n)return page('空白页',[],book?.skin===clothThemeId?clothThemePaper:0)
let a=[txt(templates[n],219,64,31,324,-2,{bold:true}),txt(today(),218,112,14,315,0,{font:5,color:red})]
if(n===3){for(let k=0;k<8;k++)a.push(txt(['周一','周二','周三','周四','周五','周六','周日','本周关键词'][k]+'\n……',137+176*(k%2),177+106*Math.floor(k/2),18,148))}
else if(n===6){for(let k=0;k<4;k++){let x=136+k%2*178,y=221+210*Math.floor(k/2);a.push(photo(x,y,158,157,k%2?2:-2),txt('写图注',x,y+93,15,130,0,{align:'center'}))}}
else if(n>=4)a.push(photo(153,289,195,259,-3),txt(n===4?'店名\n口味\n价格\n评分':'片名\n日期\n座位\n评分',337,276,19,119),piece(n===4?72:99,329,407,74,9),txt('记下此刻的感受……',226,495,22,330))
else a.push(photo(222,271,307,225,-4),piece(n===1?87:15,219,164,120,7),...(n===2?[piece(44,255,420,218,7),piece(22,90,378,102,-16)]:[piece(48,350,403,87,19)]),txt('写下今天的故事……',220,515,21,307))
return page(templates[n],a,n===3?3:0)
}
let db,state,book,at=0,selected='',active='',read=false,closed=false,single=false,scale=1,zoom=1,dx=0,dy=0,stacks=[],future=[],revision=0,pending=0,cache=new Map(),busy=false,saving=0,failed=false,seriesNo=8,filter='',moving=false
const cur=()=>book.pages[at],sel=()=>cur()?.items.find(o=>o.id===selected),sides=[0,1].map(i=>{let stage=new K.Stage({container:'c'+i,width:450,height:600}),layer=new K.Layer();stage.add(layer);return{stage,layer,idx:-1}})
function toast(t){$('toast').textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').textContent='',2600)}
function saved(t,bad=false){$('status').className=bad?'bad':'';$('status').innerHTML=icon(bad?'circle-alert':'circle-check',16)+t}
function save(){
book.at=at;state.current=book.id;clearTimeout(pending);saved('正在保存')
pending=setTimeout(flush,320)
}
function flush(){
clearTimeout(pending);pending=0;if(!db)return saveBad()
let id=++saving
try{let tx=db.transaction('store','readwrite'),s=tx.objectStore('store'),get=s.get('version');get.onsuccess=()=>{if((get.result||0)!==revision){tx.abort();return} s.put(state,'data');s.put(revision+1,'version')};tx.oncomplete=()=>{revision++;failed=false;if(id===saving&&!pending)saved('已保存到本机')};tx.onabort=saveBad}catch{saveBad()}
}
function saveBad(){failed=true;saved('未保存 · 下载备份',true);toast('本机写入失败或其他窗口已修改，请导出备份')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&book&&pending)flush()})
window.addEventListener('pagehide',()=>{if(book&&pending)flush()})
function checkpoint(){stacks.push({b:clone(book),at});if(stacks.length>50)stacks.shift();future=[]}
function undo(re=false){let from=re?future:stacks,to=re?stacks:future;if(!from.length||busy)return;to.push({b:clone(book),at});let h=from.pop();state.books[state.books.indexOf(book)]=book=h.b;at=h.at;selected='';closePanel();update();flush()}
function update(){render();save()}
function imageFor(url){
if(!cache.has(url)){let im=new Image();im.src=url;cache.set(url,im)}
return cache.get(url)
}
function texture(name){return imageFor(textures[name])}
const addShadow={shadowColor:'#321e0e',shadowOpacity:.29,shadowBlur:5,shadowOffsetY:3,shadowOffsetX:1}
function pictureSource(src){
  if(src==='sea')return sea()
  if(src==='picnic')return picnic()
  if(/^print[12456]$/.test(src))return scenery(+src.at(-1))
  return src
}
function drawPage(layer,p,interactive,index,themeId=book.skin,showPlaceholder=true){
layer.destroyChildren()
let bg=new K.Rect({width:450,height:600,fill:'#f9f3df',fillPatternImage:texture('paper'),fillPriority:'pattern',listening:false});layer.add(bg)
const clothBackground = clothPapers[p.paper-clothPaperStart]
if (clothBackground) {
  const image=imageFor(clothBackground)
  layer.add(new K.Image({image,width:450,height:600,listening:false}))
  if (!image.complete) image.addEventListener('load',()=>layer.batchDraw(),{once:true})
} else {
let th=themeFor(themeId);layer.add(new K.Rect({width:450,height:600,fill:th.paper,opacity:th.id===0?.14:.78,listening:false}))
if(p.paper>=4)layer.add(new K.Rect({width:450,height:600,fill:p.paper===4?'#d79838':'#a76a24',opacity:p.paper===4?.13:.53,listening:false}))
let paper=new K.Shape({listening:false,sceneFunc(ctx){let c=ctx._context;c.save();c.strokeStyle=themeId===3?(p.paper===3?'#d783962b':'#eb94ac75'):th.accent+'47';c.lineWidth=.72;c.fillStyle=th.accent+'73';c.beginPath()
if([1,3,4].includes(p.paper))for(let y=p.paper===1?(themeId===3?189:191):30;y<560;y+=p.paper===1?40:20){c.moveTo(30,y);c.lineTo(421,y)}
if(p.paper===3)for(let x=30;x<=420;x+=20){c.moveTo(x,30);c.lineTo(x,550)}
if(p.paper===2)for(let x=26;x<430;x+=17)for(let y=29;y<580;y+=17)c.fillRect(x,y,1.5,1.5)
c.stroke();if(p.paper===4){c.fillStyle='#c05c5150';c.fillRect(60,24,1,536)}c.restore();borderArt(c,th)}})
layer.add(paper)
}
for(let o of p.items){
if(o.hidden)continue
let g=new K.Group({id:o.id,x:o.x,y:o.y,rotation:o.r,opacity:o.opacity??1,draggable:interactive&&!o.locked&&!read&&!groupLocked(o.groupId,p)&&!layerGroup(o,p).some(item=>item.locked),listening:interactive&&!o.locked&&!read}),w=o.w,h=o.h
if(o.kind==='text'){
let t=new K.Text({text:o.text,width:w,fontSize:o.size,fontFamily:fonts[o.font],lineHeight:o.line||1.5,letterSpacing:o.spacing||0,fontStyle:(o.bold?'bold ':'')+(o.italic?'italic':'normal'),align:o.align||'left',fill:o.color,textDecoration:o.under?'underline':'',wrap:'char'})
h=t.height();if(o.highlight)g.add(new K.Rect({width:w,height:h,fill:'#f5cf64',opacity:.56}));g.add(t)
}else if(o.kind==='mat'){g.add(new K.Rect({width:w,height:h,fill:o.color,cornerRadius:3,...addShadow}))}else if(o.kind==='ink'){
g.add(inkNode(o,w,h))
}
else if(o.kind==='line')g.add(new K.Line({points:[0,5,w*.36,1,w,5,w*.83,7,20,9],closed:true,fill:o.color,opacity:.78,scaleY:o.lineScale??1}))
else{
let is=o.kind==='photo',url=is||o.kind==='custom'?pictureSource(o.src):art(o.a,o.color,w/h),img=url&&imageFor(url)
let m=is&&o.frame?(o.frameUnit??9):0,iw=w-m*2,ih=h-m*(['sea','picnic','print1','print2','print4','print5','print6'].includes(o.src)?5.3:2.8)
if(is)g.add(new K.Rect({width:w,height:h,fill:m?'#fffbed':'#efe6d5',...addShadow}))
if(img){
let pic=new K.Image({image:img,x:m,y:m,width:iw,height:ih,...(!is&&o.shadow!==false&&(o.a>=drawnStart||o.a%24!==22)?addShadow:{})})
function finish(){if(is){let cw=Math.min(img.width,img.height*iw/ih)/(o.crop||1),ch=cw*ih/iw;pic.crop({x:(img.width-cw)*(o.cx??.5),y:(img.height-ch)*(o.cy??.5),width:cw,height:ch})}layer.batchDraw()}
if(img.complete&&img.naturalWidth)finish();else img.addEventListener('load',finish,{once:true})
if(o.flip){pic.scaleX(-1);pic.x(m+iw)}g.add(pic);if(o.caption)g.add(new K.Text({x:0,y:h*.42,width:w,height:h*.38,align:'center',text:o.caption,fontFamily:'Kai',fontSize:h*.29,fill:o.color||'#373329',wrap:'none',ellipsis:true}))
}else if(showPlaceholder)g.add(new K.Text({text:'＋  添加照片',align:'center',width:w,y:h/2-10,fontSize:18,fontFamily:'Kai',fill:'#786953'}))
}
g.offset({x:w/2,y:h/2});layer.add(g)
if(interactive)wire(g,o,index)
}
layer.add(new K.Rect({width:450,height:600,fillPatternImage:texture('grain'),opacity:.24,globalCompositeOperation:'soft-light',listening:false}))
layer.draw()
}
function wire(g,o,index){
g.on('mousedown touchstart',e=>{if(read||e.evt.touches?.length>1)return;at=index;selected=o.id;mark();if(active&&active!=='layers'&&innerWidth<1100)closePanel();else if(active==='edit')edit();if(active==='layers')panel('layers',true)})
g.on('dblclick dbltap',()=>{if(!layerGroup(o).length)edit()})
g.on('click tap',()=>{if(o.kind==='photo'&&!o.src&&!layerGroup(o).length)upload(true)})
g.on('dragstart transformstart',e=>{if(e.type==='transformstart'&&layerGroup(o,book.pages[index]).length)return;checkpoint();moving=true;beginGroupDrag(g,o,index,e);if(e.type==='dragstart')beginAlignment(g,o,index)})
g.on('dragmove',e=>{dragAlignment(g,e.evt);if(g.groupDrag)previewGroupDrag(g)})
g.on('dragend transformend',e=>{if(e.type==='transformend'&&layerGroup(o,book.pages[index]).length)return;endAlignment(g);if(!moving)return;moving=false
if(finishGroupDrag(g))return
let sx=g.scaleX(),sy=g.scaleY()
o.x=Math.max(5,Math.min(445,g.x()));o.y=Math.max(5,Math.min(595,g.y()));o.r=g.rotation()
if(o.kind==='text'){o.size=Math.min(160,Math.max(6,o.size*sx));o.w*=sx}else{o.w*=sx;o.h*=sy}
update();if(e.type==='dragend')bounce(o.id,.974)})
}
function mark(){
sides.forEach((s,i)=>{
s.layer.find('Transformer').forEach(t=>t.destroy())
let g=selected&&s.idx===at&&s.layer.findOne('#'+selected)
if(g&&!read&&!closed){let members=layerGroup(sel())
let nodes=members.length?members.filter(item=>!item.hidden).map(item=>s.layer.findOne('#'+item.id)).filter(Boolean):[g]
const canTransform=!groupLocked(sel()?.groupId)&&!members.some(item=>item.locked)
let tr=new K.Transformer({nodes,resizeEnabled:canTransform,rotateEnabled:canTransform,listening:canTransform,keepRatio:true,shiftBehavior:members.length?'none':'default',enabledAnchors:['top-left','bottom-right','bottom-left','top-right'],flipEnabled:false,anchorSize:single?15:10,anchorCornerRadius:10,borderStroke:'#247572',anchorStroke:'#247572',anchorFill:'#fff9e9',padding:4,rotateAnchorOffset:25,boundBoxFunc:(a,b)=>b.width<16||b.height<6||b.width>880||b.height>1000?a:b});s.layer.add(tr);if(members.length)wireGroupTransformer(tr,members,nodes,canTransform)}
$(i?'right':'left').classList.toggle('current',s.idx===at)
})
let o=sel();let group=layerGroup(o);$('props').innerHTML=group.length&&!read&&!closed?'<span class="groupSize">'+esc(groupTitle(o.groupId))+'</span>'+btn('sliders-horizontal','变换','groupTransformOptions()')+btn('copy','','duplicateLayerGroup(sel().groupId)','复制整组')+btn(groupLocked(o.groupId)?'lock':'lock-open','','setGroupLock(sel().groupId)',groupLocked(o.groupId)?'解锁整组':'锁定整组')+btn('layers','','panel(\'layers\',true)','图层')+btn('unlink','解组','ungroupLayers()')+btn('x','','deselect()','取消选择'):o&&!read&&!closed?btn('sliders-horizontal','编辑','edit()')+btn('copy','','duplicate()','复制')+btn('bring-to-front','','order(1)','上移一层')+btn('send-to-back','','order(-1)','下移一层')+btn('lock','','change({locked:true});deselect()','锁定')+btn('trash-2','','removeItem()','删除')+btn('x','','deselect()','取消选择'):''
nav()
}
function deselect(){selected='';mark();if(active==='edit')closePanel()}
const bookFontLoads=new Map()
function loadVisibleBookFonts(theBook, index) {
  const spread=theBook.pages.slice(index-index%2,index-index%2+2)
  const requested=new Set(spread.flatMap(p=>p.items.filter(o=>o.kind==='text').map(o=>o.font)))
  for(const id of requested){
    if(!handIds.includes(id))continue
    const spec='22px '+fonts[id].split(',')[0]
    if(document.fonts.check(spec,'手账'))continue
    if(!bookFontLoads.has(id)){
      const fetch=document.fonts.load(spec).then(()=>{
        bookFontLoads.delete(id)
        if(book&&!busy&&!moving)render()
      }).catch(()=>bookFontLoads.delete(id))
      bookFontLoads.set(id,fetch)
    }
  }
}
function render(){
at=Math.min(Math.max(0,at),book.pages.length-1)
let first=at-at%2
loadVisibleBookFonts(book,at)
sides.forEach((s,i)=>{s.idx=first+i;$(i?'right':'left').classList.toggle('empty',s.idx>=book.pages.length);drawPage(s.layer,book.pages[s.idx]||page(),true,s.idx)})
$('title').innerHTML='<span>'+esc(book.title)+'</span>'+icon('chevron-down',15)
applyColors(book.skin)
$('book').classList.toggle('sweet',book.skin===3)
$('book').classList.toggle('closed',closed)
mark();fit()
}
function change(obj){let o=sel();if(!o)return;checkpoint();Object.assign(o,obj);update()}
function order(d){let a=cur().items,i=a.indexOf(sel());if(i<0||!a[i+d])return;checkpoint();[a[i],a[i+d]]=[a[i+d],a[i]];update()}
function removeItem(){if(layerGroup(sel()).length)return toast('先解组，再删除单个图层');if(sel()){checkpoint();cur().items=cur().items.filter(o=>o.id!==selected);selected='';closePanel();update()}}
function duplicate(){if(sel())insert({...sel(),id:uid(),x:sel().x+15,y:sel().y+15,locked:false})}
function insert(o, target) {
  if(closed)cover()
  checkpoint()
  if(target) at=target.index
  cur().items.push(o)
  selected=o.id
  if(!target?.keepDrawer)closePanel()
  update()
  bounce(o.id,.68)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function bounce(id,start){if(reduce.matches)return;let g=sides.find(s=>s.idx===at)?.layer.findOne('#'+id);if(!g)return;g.scale({x:start,y:start});g.to({scaleX:1,scaleY:1,easing:K.Easings.BackEaseOut,duration:.27})}
function btn(i,t,f,title=t,cl=''){return `<button type="button" title="${esc(title)}" aria-label="${esc(title)}" class="${cl}" onclick="${f}">${i?icon(i):''}${t}</button>`}
const toolList=[['type','文字','text'],['sticker','贴纸','art'],['image','照片','photo'],['layout-template','模板','tpl'],['notebook','纸张','paper'],['layers','图层','layers'],['list','目录','pages'],['book','封面','cover'],['pencil','手绘','ink']]
function nav(){
$('undo').disabled=!stacks.length;$('redo').disabled=!future.length
$('read').innerHTML=icon(read?'pencil':'book-open')+'<span class="txt">'+(read?'编辑':'阅读')+'</span>'
let n=book.pages.length,first=at-at%2
$('bar').innerHTML=closed?btn('book-open','打开手账','cover()')+btn('palette','封面 DIY','openCoverDIY()'):btn('chevron-left','','turn(-1)','上一页')+`<button onclick="panel('pages')" title="页码与目录"><span>${single?at+1:first+1+(first+1<n?'–'+(first+2):'')} / ${n}</span></button>`+btn('chevron-right','','turn(1)','下一页')+(read?'':`<button id="add" onclick="addPage()" title="新增一页">${icon('plus')}</button>`+alignmentButton())+`<i class="div"></i>`+btn('minus','','magnify(-.15)','缩小')+btn('',Math.round(zoom*100)+'%','magnify(0)','适应屏幕')+btn('plus','','magnify(.15)','放大')
all('#tools button').forEach((b,i)=>b.classList.toggle('on',toolList[i][2]===active||closed&&i===7))
}
function fit(){
let w=innerWidth,h=$('desk').clientHeight,mobile=w<=800;single=w<900||w/h<1.06;document.body.classList.toggle('single',single)
let pad=mobile?(read?74:147):96, avail=w-(mobile?22:single?150:228),shift=0
if(active&&!mobile&&w>=1100){avail-=298;shift=165}
if(closed)avail=w-120
scale=Math.max(.12,Math.min(avail/(single||closed?492:970),(h-pad)/650,1.65))*zoom
$('book').style.transform=`translate(-50%,-50%) translate(${dx+shift}px,${dy-(mobile?(read?27:58):28)}px) scale(${scale})`
}
function magnify(d){zoom=d?Math.max(.45,Math.min(3,zoom+d)):1;if(!d||zoom<=1)dx=dy=0;fit();nav()}
function reading(){stopInk();read=!read;document.body.classList.toggle('reading',read);closePanel();deselect();render()}
function cover(){stopInk();
if(busy)return;closePanel();deselect();closed=!closed;zoom=1;dx=dy=0;render()
let target=closed?$('lid'):$('right').classList.contains('current')||!single?$('right'):$('left')
if(!reduce.matches)target.animate([{transform:'rotateY(-78deg)',filter:'brightness(.5)'},{transform:'rotateY(4deg)',offset:.82},{transform:'none',filter:'brightness(1)'}],{duration:510,easing:'ease-out'})
}
function turn(d){if(busy)return;if(closed)return cover();let n=(single?at:at-at%2)+d*(single?1:2);if(n<0)return cover();if(n>=book.pages.length)return toast('已经是最后一页');go(n)}
function addPage(n=0,copy=false){if(read||busy)return;checkpoint();let p=copy?clone(cur()):template(n);if(copy){p.id=uid();p.name+=' 副本';p.items.forEach(o=>o.id=uid())}book.pages.splice(at+1,0,p);go(at+1)}
function closePanel(){if(active==='layers')resetLayerChoice();active='';$('panel').classList.remove('show');$('panel').innerHTML='';nav();fit()}
function popup(title,html){$('modal').classList.remove('wardrobe','coverEditor','shelfModal');$('modal').innerHTML='<h2>'+title+btn('x','','hide()','关闭')+'</h2>'+html;$('shade').style.display='flex'}
function hide(){pdfJob?.abort();$('modal').classList.remove('wardrobe','coverEditor','shelfModal');$('shade').style.display='none';$('modal').innerHTML=''}
function tool(i){if(i===8)return startInk();stopInk();let key=toolList[i][2];if(key==='cover')return cover();if(closed)cover();if(key==='text')return textBox(true);if(key==='photo')return upload();panel(key)}
const handIds=[0,6,7,8,9,10]
let draftFont=0
function fontUI(font,content,draft=false){
 const choose=i=>(draft?'pickDraft(':'pickFont(')+i+')'
 return '<h3>手写字体</h3><div class="fontsHand">'+handIds.map(i=>btn('',fontNames[i]+'<span style="font-family:'+fonts[i]+'">'+esc((content.trim()||'今天的好心情').slice(0,18))+'</span>',choose(i),fontNames[i],font===i?'on':'')).join('')+'</div><div class="fontsOther">'+[1,2,3,4,5].map(i=>btn('',fontNames[i],choose(i),fontNames[i],font===i?'on':'')).join('')+'</div>'
}
function pickDraft(i){draftFont=i;$('writing').style.fontFamily=fonts[i];$('draftStyles').innerHTML=fontUI(i,$('writing').value,true)}
function pickFont(i){if(sel()?.kind!=='text')return;change({font:i});edit()}
function textBox(fresh=false){
let o=fresh?txt('',225,277,23,300):sel();if(!o)return
popup(fresh?'写一段文字':'修改文字',`<textarea id="writing" maxlength="3000" placeholder="今天，想记下什么？">${esc(o.text)}</textarea><div class="row">${btn('check','完成','commitText('+fresh+')','完成','primary')}</div><div id="draftStyles"></div>`)
pickDraft(o.font)
$('writing').oninput=()=>{for(let item of all('#draftStyles .fontsHand span'))item.textContent=($('writing').value.trim()||'今天的好心情').slice(0,18)}
$('writing').focus()
}
function commitText(f){let t=$('writing').value;if(!t.trim())return toast('先写点什么吧');hide();if(f)insert(txt(t,225,280,22,313,0,{font:draftFont}));else change({text:t,font:draftFont});edit()}
function edit(){if(sel()&&!layerGroup(sel()).length)panel('edit',true)}
function range(label,k,v,min,max,step=1){return `<label class="row">${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${v}" oninput="this.nextElementSibling.value=this.value" onchange="change({${k}:+this.value})"><output>${Math.round(v*100)/100}</output></label>`}
function panel(key,refresh=false){
if(active===key&&!refresh)return closePanel()
if(key==='edit'&&!sel())return closePanel()
active=key;let p=$('panel'),o=sel(),content='',title=toolList.find(t=>t[2]===key)?.[1]||'编辑',row=s=>'<div class="row">'+s+'</div>'
if(key==='art')content=`<input id="search" placeholder="搜索贴纸、胶带、邮戳…" value="${esc(filter)}" oninput="filter=this.value;showArt()"><div class="row"><select onchange="seriesNo=+this.value;filter='';panel('art',true)">${[...series,'我的收藏','最近使用','我的贴纸'].map((t,i)=>'<option value="'+i+'" '+(i===seriesNo?'selected':'')+'>'+t+'</option>').join('')}</select></div><div class="libraryBar"><button onclick="openStickerLibrary()" class="${seriesNo===librarySeries()?'on':''}">我的贴纸</button><button onclick="$('stickerFile').click()">＋ 导入图片</button><button class="clothLink ${seriesNo===clothSeries?'on':''}" onclick="packSwitch(clothSeries)">布纹手作 · 布片、线迹与布签</button></div>${packButtons()}${clothGroupButtons()}<button class="cafeShortcut ${seriesNo===cafeSeries?'on':''}" onclick="packSwitch(cafeSeries)">咖啡随记</button><p class="materialGuide"><span class="materialGuideDesktop">拖到纸上定位，点一下放在当前页。</span><span class="materialGuideTouch">点素材即可贴上，拖右下角 ⋮⋮ 可精确放置。</span></p><div class="grid" id="gallery"></div>`
if(key==='paper')content='<p>当前第 '+(at+1)+' 页 · 换纸保留全部图层</p><div class="grid">'+paperNames.map((t,i)=>btn('file',t,'paperSet('+i+')',t,i===cur().paper?'on':'')).join('')+'</div>'+clothPaperOptions()+'<h3>本册主题</h3>'+row(btn('palette',themeFor(book.skin).name+' · 换主题','themes()','更换手账主题','box'))
if(key==='tpl')content='<p>在当前页后插入新模板</p>'+clothTemplatePanel()+'<h3>常用模板</h3><div class="grid">'+templates.map((t,i)=>btn(['file','notebook-pen','tickets','calendar-days','coffee','film','images','heart','sticker'][i],t,'addPage('+i+')',t,'box')).join('')+'</div>'
if(key==='layers')content=layerList()
if(key==='pages')content=`<input placeholder="搜索页名、日期、正文" oninput="searchPages(this.value)"><div id="pagelist"></div>`+(read?'':row(btn('plus','新页','addPage()')+btn('copy','复制页','addPage(0,true)'))+row(btn('arrow-up','前移','movePage(-1)')+btn('arrow-down','后移','movePage(1)'))+row(btn('pencil-line','改页名','renamePage()')+btn('trash','移除','trashPage()'))+'<h3>回收站</h3>'+book.bin.map((x,i)=>btn('rotate-ccw',esc(x.name),'restore('+i+')')).join(''))
if(key==='edit'){
let s=o.kind==='text',a=o.kind==='art'||o.kind==='custom',im=o.kind==='photo'
title=s?'文字排版':a?'贴纸':im?'照片':'笔画'
if(s)content=row(btn('pencil','修改内容','textBox()','修改内容','box'))+fontUI(o.font,o.text)+range('字号','size',o.size,6,100)+range('字距','spacing',o.spacing||0,-1,10,.5)+range('行高','line',o.line,1,2.5,.1)+row(['bold','italic','under','highlight'].map((k,i)=>btn(['bold','italic','underline','highlighter'][i],'','change({'+k+':'+!o[k]+'});edit()',k,o[k]?'on':'')).join(''))+row(['left','center','right'].map(k=>btn('align-'+k,'','change({align:\''+k+'\'})',k)).join(''))+range('框宽','w',o.w,32,445)
if(im)content=row(btn('image','替换照片','upload(true)')+btn('frame','切换白边','change({frame:'+!o.frame+'});edit()'))+range('裁剪','crop',o.crop||1,1,4,.05)+range('水平','cx',o.cx??.5,0,1,.01)+range('垂直','cy',o.cy??.5,0,1,.01)
if(a)content=row(btn('flip-horizontal','镜像','change({flip:'+!o.flip+'});edit()')+btn('sun','阴影','change({shadow:'+(o.shadow===false)+'});edit()'))+(typeof o.a==='number'?row(btn('heart',book.fav.includes(o.a)?'取消收藏':'收藏','favorite()')):'')+(o.a<drawnStart&&o.a%24>=14&&o.a%24<18?range('长度','w',o.w,40,430):'')
if(clothSticker(o.a)?.arrow!==undefined)content+=row('墨色 <input aria-label="墨色" type="color" value="'+(o.color||arrowColors[clothSticker(o.a).arrow])+'" onchange="change({color:this.value})">')
if(clothSticker(o.a))content+=row(btn('bring-to-front','移到顶层','moveClothLayer(true)')+btn('send-to-back','移到底层','moveClothLayer(false)'))
if(a&&(clothSticker(o.a)?.writable||(o.a<drawnStart&&[18,19,21].includes(o.a%24))))content+='<h3>标签文字</h3><input maxlength="14" placeholder="写在标签上" value="'+esc(o.caption||'')+'" oninput="change({caption:this.value})">'
if(!im&&o.kind!=='custom'&&!(o.a>=drawnStart)&&o.a!=='flower'&&o.a!==48&&!(o.a>=192&&o.a<206)&&!(o.a>=216&&o.a%24<8))content+=row('颜色 <input type="color" value="'+(o.color||palette[Math.floor(o.a/24)]||red)+'" onchange="change({color:this.value})">')
content+='<hr>'+range('旋转','r',o.r,-180,180)+range('透明','opacity',o.opacity??1,.05,1,.05)+row(btn('locate','移回页心','change({x:225,y:300})')+btn('check','完成','closePanel();deselect()','完成','primary'))
}
p.innerHTML='<h2>'+title+btn('x','','closePanel()','关闭')+'</h2>'+content;p.classList.add('show');if(!refresh)p.scrollTop=0
if(key==='art')showArt();if(key==='pages')searchPages('');nav();fit()
}
function favorite(){let a=sel().a;book.fav=book.fav.includes(a)?book.fav.filter(i=>i!==a):[a,...book.fav];save();edit()}
function showArt(){if(seriesNo===librarySeries())return renderStickerLibrary();let ids=filter?names.map((_,i)=>i).filter(i=>names[i].includes(filter)):seriesNo===series.length?book.fav:seriesNo===series.length+1?book.recent:seriesNo===clothSeries?clothAssetIds():seriesNo===cafeSeries?cafeDesigns.map((_,i)=>cafeStart+i):Array.from({length:24},(_,i)=>seriesNo*24+i)
$('gallery').innerHTML=ids.map(i=>`<button class="${clothSticker(i)?'clothTile':''}" title="${names[i]}" data-material="${i}" onclick="stick(${i})"><img loading="lazy" alt="" src="${art(i)}">${names[i].split(' ')[1]}${materialHandle}</button>`).join('')||'<p>暂无贴纸</p>'}
function stick(i, target) {
  if (!names[i]) return
  const offset=cur().items.length%4*9
  const x=target?.x??(208+offset),y=target?.y??(273+offset)
  const rotation=target?0:-5
  const textile=clothSticker(i)
  let item
  if(textile) item=clothElement(i-clothStart,x,y,textile.width>165?158:113,rotation)
  else if(i>=drawnStart) item=piece(i,x,y,103,rotation,{h:103})
  else item=piece(i,x,y,i%24>=14&&i%24<=21?166:99,rotation,i===211?{h:84}:{})
  insert(item,target)
  book.recent=[i,...book.recent.filter(a=>a!==i)].slice(0,30)
}
function paperSet(i){checkpoint();cur().paper=i;update();panel('paper',true)}
function layerAction(i,k){let o=cur().items[i];if(k==='pick'){if(o.locked||o.hidden)return toast('请先解锁或显示此层');selected=o.id}else{checkpoint();o[k]=!o[k];selected='';update()}mark();panel('layers',true)}
function searchPages(q){$('pagelist').innerHTML=book.pages.map((p,i)=>[p.name,p.date,...p.items.map(o=>o.text)].join(' ').includes(q)?`<button class="list ${i===at?'on':''}" onclick="go(${i})">${i+1}. <span>${esc(p.name)}</span><small>${esc(p.date)}</small></button>`:'').join('')}
function renamePage(){popup('页面信息','<input id="pname" maxlength="42" value="'+esc(cur().name)+'"><input type="date" id="pdate" value="'+esc(cur().date)+'">'+btn('check','保存','pageInfo()'))}
function pageInfo(){checkpoint();cur().name=$('pname').value||'未命名';cur().date=$('pdate').value||today();hide();update();panel('pages',true)}
function movePage(d){let a=book.pages;if(!a[at+d])return;checkpoint();[a[at],a[at+d]]=[a[at+d],a[at]];at+=d;update();panel('pages',true)}
function trashPage(){checkpoint();book.bin.unshift(...book.pages.splice(at,1));if(!book.pages.length)book.pages.push(page());selected='';update();panel('pages',true)}
function restore(i){checkpoint();book.pages.splice(at+1,0,...book.bin.splice(i,1));go(at+1)}
function storageInfo(){popup('本机保存','<p>仅在当前浏览器中保存。请定期下载整本备份，备份含私人照片和回收站内容，请妥善保管。</p>'+btn('archive','下载备份','backup()'))}
function switchBook(i){
  if(!state.books[i])return
  hide();closePanel()
  book=state.books[i];at=book.at||0;selected='';stacks=[];future=[];closed=false;dx=dy=0;zoom=1
  noteBookOpened(book)
  update();flush()
}
function upload(replace=false){
let input=$('file');input.value='';input.onchange=async()=>{let f=input.files[0];if(!f)return;if(f.size>20971520)return toast('请选用小于 20 MB 的照片')
let url=URL.createObjectURL(f);try{let im=new Image();im.src=url;await im.decode();let c=document.createElement('canvas'),m=Math.min(1,2560/Math.max(im.width,im.height));c.width=im.width*m;c.height=im.height*m;c.getContext('2d').drawImage(im,0,0,c.width,c.height);let src=c.toDataURL(f.type==='image/png'?'image/png':'image/jpeg',.91)
if(replace&&sel()?.kind==='photo')change({src,crop:1,cx:.5,cy:.5});else{let z=Math.min(296/c.width,355/c.height);insert({...photo(225,280,c.width*z+18,c.height*z+25,-4,src),frame:f.type!=='image/png'})}
}catch{toast('图片无法读取，请换用 JPEG、PNG 或 WebP')}finally{URL.revokeObjectURL(url)}};input.click()
}
function download(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),45000)}
async function backup(target=book){
  hide()
  const zip=new JSZip()
  const name=target.title
  zip.file('manifest.json',JSON.stringify({version:1,book:target}))
  try{download(await zip.generateAsync({type:'blob'}),name+'-拾页.zip');toast('备份已生成')}
  catch{toast('备份生成失败，请再试一次')}
}
$('archive').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return
try{
if(f.size>120000000)throw Error()
let z=await JSZip.loadAsync(f),entry=z.file('manifest.json');if(!entry||entry._data.uncompressedSize>150000000)throw Error()
let {version,book:b}=JSON.parse(await entry.async('string'))
if(!validCoverDesign(b.coverDesign)||!validLibrary(b.stickerLibrary)||version!==1||!Number.isInteger(b.skin)||!collections[b.skin]||typeof b.title!=='string'||!b.pages.length||b.pages.length>1200||!Number.isInteger(b.at)||!b.pages[b.at]||![...b.fav,...b.recent].every(i=>Number.isInteger(i)&&i>=0&&i<names.length))throw Error()
for(let p of [...b.pages,...b.bin]){
if(typeof p.name!=='string'||typeof p.date!=='string'||!Array.isArray(p.items)||!validGroups(p.groups))throw Error()
for(let o of p.items){
if((o.eraseMasks!==undefined&&(o.kind!=='ink'||!validEraseMasks(o.eraseMasks)))||
(o.layerName!==undefined&&(typeof o.layerName!=='string'||o.layerName.length>48))||
(o.groupId!==undefined&&(typeof o.groupId!=='string'||!(/^[a-z0-9]+$/).test(o.groupId)))||
(o.brushStyle!==undefined&&(o.kind!=='ink'||!Object.hasOwn(brushStyles,o.brushStyle)))||
(o.brushSmooth!==undefined&&(!Number.isFinite(o.brushSmooth)||o.brushSmooth<0||o.brushSmooth>1))||
o.kind==='custom'&&(typeof o.src!=='string'||!stickerImagePattern.test(o.src)||typeof o.captionName!=='string')||o.caption!=null&&typeof o.caption!=='string'||o.kind==='ink'&&(!Array.isArray(o.points)||o.points.length>50000||!o.points.every(Number.isFinite)||!Number.isFinite(o.pen))||!/^[a-z0-9]+$/.test(o.id)||![o.x,o.y,o.w,o.h,o.r].every(n=>Number.isFinite(n)&&Math.abs(n)<15000)||!['art','text','photo','line','ink','mat','custom'].includes(o.kind)||Object.entries(o).some(([k,v])=>!['number','boolean'].includes(typeof v)&&!['kind','id','text','color','a','src','align','points','caption','captionName','layerName','groupId','brushStyle','eraseMasks'].includes(k))||o.color&&!/^#[0-9a-f]{6}$/i.test(o.color)||o.src&&o.src!=='sea'&&o.src!=='picnic'&&!/^print[12456]$/.test(o.src)&&!/^data:image\/(png|jpeg|webp);base64,/.test(o.src)||o.kind==='text'&&(!Number.isInteger(o.font)||!fonts[o.font]||typeof o.text!=='string'||!Number.isFinite(o.size))||o.kind==='art'&&o.a!=='flower'&&!(Number.isInteger(o.a)&&names[o.a]))throw Error()
}}
b.id=uid();b.title+='（导入）';state.books.push(b);switchBook(state.books.length-1);toast('已导入独立副本')
}catch{toast('无法读取备份，请检查版本、文件大小或内容')}}
function exportBox(){popup('导出手账',`<p>当前第 ${at+1} 页 · 仅导出纸面内容</p><div class="row">${btn('image','标准 PNG','png(1200)','','box')+btn('download','高清 PNG','png(2400)','高清 PNG','primary')}</div>`+(!single&&book.pages[at-at%2+1]?btn('book-open','双页合图 · 2400 × 1600','png(1200,true)'):'')+'<hr>'+btn('book-open','整本 PDF','pdfOptions()','整本 PDF','box')+btn('archive','整本可编辑备份','backup()')+btn('upload','导入备份',"$('archive').click()")+'<p>作品只存本机浏览器，请定期备份。导入后会生成新副本。</p>')}
async function png(w,spread=false){hide();toast('正在生成图片…');let host=document.createElement('div'),stage=new K.Stage({container:host,width:450,height:600}),l=new K.Layer();stage.add(l)
try{
let exportPages=spread?book.pages.slice(at-at%2,at-at%2+2):[cur()]
let used=new Set(exportPages.flatMap(p=>p.items.filter(o=>o.kind==='text'&&!o.hidden).map(o=>o.font)))
await Promise.all([...used].filter(i=>handIds.includes(i)).map(i=>document.fonts.load('22px '+fonts[i].split(',')[0])))
let canvas=document.createElement('canvas');canvas.width=w*(spread?2:1);canvas.height=w*4/3
for(let i=0;i<(spread?2:1);i++){
drawPage(l,book.pages[spread?at-at%2+i:at],false,at,book.skin,false);await Promise.all(l.find('Image').map(n=>n.image().decode()));await document.fonts.ready
l.draw();canvas.getContext('2d').drawImage(stage.toCanvas({pixelRatio:w/450}),i*w,0)}
let b=await new Promise(r=>canvas.toBlob(r));if(!b)throw Error();download(b,book.title+'-'+(spread?'双页':at+1)+'.png');toast('图片已生成')
}catch(err){console.error(err);toast('图片未加载或内存不足，请重试标准尺寸')}finally{stage.destroy()}}
function setup(){
setupMaterialDrag()
setupLayerSort()
initInk()
document.querySelector('.logo').innerHTML=icon('book-heart',29)+'拾页'
$('undo').innerHTML=icon('undo-2');$('redo').innerHTML=icon('redo-2');$('exp').innerHTML=icon('download',18)+'导出'
$('tools').innerHTML=toolList.map(([i,t],k)=>btn(i,t,'tool('+k+')')).join('')
$('tabs').innerHTML=['目录','贴纸','纸张'].map((t,i)=>`<button style="background:${['#ad4832','#b88136','#436c63'][i]}" onclick="tool(${[6,1,4][i]})">${t}</button>`).join('')
$('spine').innerHTML=[53,111,169,428,486,544].map(y=>['span','span','i'].map(t=>`<${t} style="top:${y}px"></${t}>`).join('')).join('')
$('shade').onclick=e=>{if(e.target===$('shade'))hide()}
for(let s of sides)s.stage.on('mousedown touchstart',e=>{if(e.target!==s.stage||busy||e.evt.touches?.length>1)return
if(read||ink)return
if(s.idx>=book.pages.length){at=book.pages.length-1;addPage();return}
at=s.idx;closePanel();deselect();save()})
for(let [i,el] of [$('left'),$('right')].entries()){
let corner=document.createElement('button');corner.className='curl';corner.title=i?'向后翻页':'向前翻页';wireCorner(corner,i?1:-1);el.append(corner)}
let rib=$('ribbon'),start
rib.onpointerdown=e=>{rib.setPointerCapture(e.pointerId);start=e.clientX;rib.getAnimations().forEach(a=>a.cancel())}
rib.onpointermove=e=>{if(start!=null)rib.style.transform='rotate('+Math.max(-55,Math.min(55,(start-e.clientX)*.7))+'deg)'}
rib.onpointerup=e=>{if(start==null)return;let pos=rib.style.transform||'rotate(0deg)';if(Math.abs(start-e.clientX)<6)panel('pages');start=null;rib.style.transform='';if(!reduce.matches)rib.animate([pos,'rotate(18deg)','rotate(-11deg)','rotate(5deg)','rotate(-2deg)','rotate(0deg)'],{duration:820,easing:'ease-out'})}
let drag,pinch
let distance=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
$('desk').addEventListener('touchstart',e=>{if(!busy&&e.touches.length===2){drag=null;for(const area of all('.ink'))area.cancelStroke?.();pinch=[distance(e),zoom,e.touches[0].clientX,e.touches[0].clientY,dx,dy];moving=false;for(let s of sides)s.layer.getChildren().forEach(n=>n.stopDrag());render()}},{passive:true})
$('desk').addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){zoom=Math.min(3,Math.max(.45,pinch[1]*distance(e)/pinch[0]));dx=pinch[4]+e.touches[0].clientX-pinch[2];dy=pinch[5]+e.touches[0].clientY-pinch[3];fit();nav();e.preventDefault()}},{passive:false})
$('desk').ontouchend=()=>pinch=null
$('desk').onpointerdown=e=>{if(e.target===$('desk')){closePanel();deselect()}if((zoom>1&&e.target===$('desk'))||read||e.button===1)drag=[e.clientX,e.clientY,dx,dy]}
window.addEventListener('pointermove',e=>{if(drag&&!pinch&&!read){dx=drag[2]+e.clientX-drag[0];dy=drag[3]+e.clientY-drag[1];fit()}})
window.addEventListener('pointerup',e=>{if(drag&&read&&!pinch&&!closed&&!busy&&!e.target.closest?.('.curl')&&e.target.closest?.('.sheet')){let d=e.clientX-drag[0];if(Math.abs(d)>55)turn(d<0?1:-1);else if(Math.abs(d)<10)turn(single?(e.clientX>innerWidth*.5?1:-1):(e.target.closest('#left')?-1:1))}drag=null})
window.onresize=fit
window.onkeydown=e=>{if(busy)return;
if(e.key==='Escape'){stopInk();hide();closePanel();deselect();return}
if(e.isComposing||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||$('shade').style.display==='flex')return
if(!read&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(e.shiftKey);return}
if(!read&&layerGroup(sel()).length){if(e.key.startsWith('Arrow')){e.preventDefault();const d=e.shiftKey?10:1;shiftLayerGroup(d*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),d*((e.key==='ArrowDown')-(e.key==='ArrowUp')))}return}
if(!read&&sel()){if(['Backspace','Delete'].includes(e.key)){e.preventDefault();removeItem()}if(e.key==='Enter')edit()
if(e.key.startsWith('Arrow')){let d=e.shiftKey?10:1;change({x:sel().x+d*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y:sel().y+d*((e.key==='ArrowDown')-(e.key==='ArrowUp'))})}}
else if(e.key==='ArrowLeft'||e.key==='ArrowRight')turn(e.key==='ArrowRight'?1:-1)
}}
async function init(){
setup()
let open=indexedDB.open('Shiye-Coast',1)
open.onupgradeneeded=()=>open.result.createObjectStore('store')
let stored=new Promise(resolve=>{open.onsuccess=()=>{db=open.result;let s=db.transaction('store').objectStore('store'),v=s.get('version'),get=s.get('data');get.onsuccess=()=>{revision=v.result||0;resolve(get.result)};get.onerror=()=>resolve()};open.onerror=()=>resolve()})
await Promise.allSettled([document.fonts.load('22px Kai'),texture('paper').decode(),texture('grain').decode(),imageFor(sea()).decode()])
state=await stored||{books:[sample()]};let upgraded=!state.picnicVersion
if(upgraded){const fresh=sweetBook();state.books.unshift(fresh);state.current=fresh.id;state.picnicVersion=1}
book=state.books.find(b=>b.id===state.current)||state.books[0];at=book.at||0;render();if(db){if(!revision||upgraded||!shelfMeta(book.id).openedAt){noteBookOpened(book);save()}else saved('已保存到本机')}else saveBad()
if(!reduce.matches)$('book').animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:380})
}
init()
 
