const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)],pick=(a,i)=>a[(i%a.length+a.length)%a.length],seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),uid=()=>Math.random().toString(36).slice(2),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const icon=(i,w=20)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(icons[i]||icons.star).map(([a,b])=>'<'+a+' '+Object.keys(b).map(k=>k+'="'+b[k]+'"').join(' ')+'/>').join('')+'</svg>'
const svg=(w,h,a)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*3+'" height="'+h*3+'" viewBox="0 0 '+w+' '+h+'">'+a+'</svg>')
const red='#ab4932',navy='#234756',cream='#fff4d7',green='#587459'
function rnd(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function sea(){
const r=rnd(31)
return svg(500,365,`<path fill="#75b1c5" d="M0 0H500V365H0Z"/><path fill="#aed1ce" d="M0 110Q155 118 233 146T500 95V243H0Z"/>
<circle cx="151" cy="101" r="47" fill="#ffda8b"/>
<g fill="#fff4d9"><path d="M0 93Q16 64 47 70Q70 36 97 67Q119 64 138 82L209 89L78 91L93 99H0M500 34Q459 27 444 60Q402 43 387 86Q347 74 325 93L246 105H500M0 144L57 132L103 140L226 149H0M230 126L280 117L350 121Z"/></g>
<path fill="#668e92" d="M0 207L44 173L81 184L108 169L201 201L297 180L377 206V228H0Z"/><path fill="#396778" d="M0 180L48 193L78 208L122 201L167 214H0Z"/>
<path fill="#297c8c" d="M0 212H500V365H0Z"/><path fill="#155267" d="M0 264Q124 257 211 238L462 226V365H0Z"/><path fill="#48a5a3" d="M0 299L261 268L63 310L218 298L0 353Z"/>
${seq(144,i=>`<path stroke="${pick(['#cce2d0','#89beba','#faffdf','#297585'],i)}" opacity=".8" stroke-width="${r()*2}" d="M${r()*415-50} ${214+r()*150}l${r()*67} -2"/>`)}
<path fill="#254456" d="M194 365L233 330L218 312L276 277L268 260L301 227L346 201L500 172V365Z"/><path fill="#ad7951" d="M316 227L278 273L305 266L261 324L326 283L375 208L394 256L381 285L445 237L500 232V176Z"/>
<path fill="#d0a057" d="M220 314L297 272L341 261L308 284ZM284 246L309 213L474 174L500 215L417 206Z"/>
<path fill="#697838" d="M283 238L301 218L358 187L500 163V201L435 202L389 209L344 206Z"/>
<path fill="#fff4d4" d="M346 198L359 82H388L401 198Z"/><path fill="#cc4a32" d="M353 134L356 107H391L394 134ZM348 183L351 157H397L400 183Z"/>
<path fill="#183f52" opacity=".32" d="M377 82H388L401 198H375Z"/><path fill="#203e49" d="M350 83H396V91H350ZM358 80V57L373 42L389 57V80ZM372 41V29H375V44ZM365 198V177Q372 169 378 177V198ZM367 142H373V151H367ZM367 96H373V105H367Z"/><path fill="#ffcf70" d="M361 61H369V77H361ZM372 61H381V77H372Z"/>
<path fill="#bf3d2a" d="M352 57L374 40L395 57Z"/><path stroke="#203e49" fill="none" stroke-width="2" d="M350 87V75H396V87M356 75V86M391 75V86"/>
<path fill="#fff0cd" d="M392 184V161L409 144L453 152V182Z"/><path fill="#b94029" d="M388 162L408 139L444 139L464 163H423L408 147L395 162Z"/><path fill="#274355" d="M405 169H412V185H405ZM429 167H436V176H429ZM446 167H452V176H446Z"/>
<path fill="#244845" d="M277 365Q330 310 385 320Q401 279 438 285Q458 252 500 250V365Z"/>
${seq(100,i=>`<circle cx="${310+r()*190}" cy="${360-r()*45-i*.22}" r="${1+r()*4}" fill="${pick(['#e9b343','#f5d189','#879345','#647d41'],i)}"/>`)}
<g fill="#fffcdf"><path d="M84 246L110 201V246ZM114 216L131 246H114Z"/><path d="M164 265L179 235V265Z"/></g><path fill="#9d3d2b" d="M79 248H136L126 255H89ZM158 267H188L183 272H164Z"/>
<g stroke="#203b47" stroke-width="3" fill="none">${[[209,58],[243,80],[269,44],[71,124]].map(([x,y])=>`<path d="M${x} ${y}q12 -2 17 8q4 -10 18 -12"/>`).join('')}</g>`)
}
function flower(seed=1){
const r=rnd(seed)
return svg(170,230,`<g stroke="#626337" fill="none" stroke-width="2"><path d="M78 226Q107 138 48 46M85 195Q88 122 129 75M84 207Q72 172 28 130"/></g>`+seq(11,i=>{
const x=i<7?85-(6-i)**2:91+(i-7)*8,y=i<7?68+i*20:165-(i-7)*17
return `<g transform="translate(${x} ${y}) rotate(${i%2?25+r()*36:-35-r()*35})"><path fill="${pick(['#697038','#485e36','#83833c'],i)}" d="M0 0Q-22 -34 3 -61Q15 -22 0 0"/><path stroke="#b7ac64" d="M0 0L2 -53"/></g>`
})+[[48,46,1],[129,75,.81],[29,132,.66]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">`+seq(16,i=>`<ellipse rx="6" ry="${15+r()*5}" cy="-21" transform="rotate(${22.5*i+r()*8})" fill="${pick(['#fff9e1','#ebddbb','#f4edcf'],i)}" stroke="#c6ae80" stroke-width=".6"/>`)+`<circle r="13" fill="#c88728"/>`+seq(42,i=>`<circle cx="${r()*17-8}" cy="${r()*17-8}" r="1.4" fill="${pick(['#eda823','#935025','#ffcd56'],i)}"/>`)+'</g>').join(''))
}
const series=['旧城邮局','沿途车站','植物采集','街角咖啡','胶片日记','海盐假期','毛球来信','今日心情']
const symbols=[
'mail mailbox send stamp feather scroll-text book-heart newspaper heart at-sign paperclip pencil map-pin key-round',
'train-front tram-front plane bus car-front bike suitcase-rolling map compass signpost tickets backpack mountain flag',
'flower-2 leaf sprout trees tree-pine clover flower vegan cherry apple citrus wheat grape carrot',
'coffee croissant cup-soda dessert cake-slice ice-cream-cone sandwich milk candy cookie soup egg cherry pizza',
'camera film images clapperboard video aperture projector radio music headphones cassette-tape vinyl focus flash-light',
'sailboat shell fish waves ship anchor sun sunset umbrella tree-palm whale wind cloud-sun bird',
'cat dog rabbit bird squirrel turtle snail fish bone paw-print heart yarn milk fish-symbol',
'sun cloud-rain moon cloud-sun rainbow smile laugh frown star sparkles heart check-check zap snowflake'
].map(s=>s.replace('suitcase-rolling','luggage').replace('vinyl','disc-3').replace('flash-light','flashlight').replace('whale','fish-symbol').replace('yarn','volleyball').split(' '))
const labels=['信封 邮箱 纸飞机 印章 羽毛 信笺 日记 报纸 爱心 邮件 回形针 铅笔 定位 钥匙','火车 电车 飞机 巴士 汽车 自行车 行李箱 地图 指南针 路标 车票 背包 山峰 旗子','雏菊 树叶 嫩芽 树林 松树 四叶草 花朵 绿叶 樱桃 苹果 橘子 麦穗 葡萄 胡萝卜','咖啡 羊角包 饮料 甜点 蛋糕 冰淇淋 三明治 牛奶 糖果 饼干 热汤 鸡蛋 樱桃 披萨','相机 胶卷 相片 场记板 录像 光圈 放映机 收音机 音乐 耳机 磁带 唱片 对焦 手电筒','帆船 贝壳 鱼 海浪 轮船 船锚 太阳 日落 雨伞 棕榈树 小鱼 风 晴天 海鸟','猫 狗 兔子 小鸟 松鼠 乌龟 蜗牛 小鱼 骨头 脚印 爱心 毛线球 牛奶 鱼干','晴天 下雨 月亮 多云 彩虹 微笑 大笑 难过 星星 闪光 爱心 完成 闪电 雪花']
const palette=['#a54432','#285365','#536d43','#874e36','#404250','#2a7882','#ad6151','#bf822c']
const names=labels.flatMap((l,s)=>(l+' 条纹胶带 格子胶带 波点胶带 纯色胶带 标签 便签 票根 价签 邮戳 邮票').split(' ').map(x=>series[s]+' '+x))
function art(id,col,ratio=240/42){
const textile=clothSticker(id)
if(textile)return textile.arrow!==undefined&&col?drawHandwritingArrow(textile.arrow,col):textile.src
if(id>=drawnStart)return drawCutout(id)
if(id>=216){let extra=newArt(id,col,ratio);if(extra)return extra}
if(id==='sea')return sea()
if(id==='flower'||id===48)return flower()
if(id>=192&&id<206)return stickerSVG(id-192)
if((id===206||id===207)&&ratio<2.2){let h=300/ratio,k=col||(id===206?'#f783a6':'#95bdeb');return svg(300,h,`<defs><pattern id="c" patternUnits="userSpaceOnUse" width="25" height="25"><rect width="25" height="25" fill="#fffcfb"/><path d="M0 6H25" stroke="${k}" stroke-width="12" opacity=".57"/><path d="M6 0V25" stroke="${k}" stroke-width="12" opacity=".57"/></pattern></defs><rect width="300" height="${h}" fill="url(#c)"/>`)}
if(id>=206&&id<=209){
const k=id-206,w=Math.max(28,Math.min(2048,Math.round(ratio*42))),color=col||['#f56487','#619dea','#f46c9d','#ffce62'][k]
return svg(w,42,`<defs><pattern id="p" patternUnits="userSpaceOnUse" width="24" height="24"><rect width="24" height="24" fill="${k===3?color:'#fffcf9'}"/>${k<2?`<path stroke="${color}" stroke-width="12" opacity=".48" d="M6 0V24"/><path stroke="${color}" stroke-width="12" opacity=".46" d="M0 6H24"/>`:k===2?`<g transform="scale(.24)">${blossom(color)}</g>`:'<circle cx="12" cy="12" r="2.3" fill="white"/>'}</pattern></defs><path fill="url(#p)" d="M0 0H${w}l-4 6 4 6 -4 6 4 6 -4 6 4 6 -3 6H0l3 -6 -3 -6 4 -6 -4 -6 3 -6 -3 -6Z"/>`)
}
if(id===211)return svg(210,106,`<rect x="2" y="2" width="206" height="102" fill="#fff0b3"/><path stroke="#daa854" stroke-dasharray="3 3" d="M10 11H200V96H10Z" fill="none"/>`)
const s=Math.floor(id/24),j=id%24,c=col||palette[s],sym=symbols[s]?.[j%14],word=['POST','RAIL','FLORA','CAFÉ','FILM','OCEAN','PET','TODAY','BERRY','WOODS','BAKE','LUNA','MUSIC'][s]
if(j<8){
let alt=pick(['#d7ab65','#8ba389','#d18a62','#94b8b7'],j+s),ink=col||c
let badge=pick([
'<path d="M8 12H92V88H8Z" rx="4"/>',
'<circle cx="50" cy="50" r="43"/>',
'<path d="M50 3L61 9L74 10L81 20L92 27L92 40L98 51L91 62L90 75L79 81L72 91L60 91L50 97L38 91L26 90L20 80L9 74L9 62L3 51L9 39L10 26L22 19L29 9L39 9Z"/>',
'<path d="M9 49A41 41 0 0 1 91 49V92H9Z"/>'],j)
return svg(100,100,`<g fill="${cream}" stroke="${cream}" stroke-width="7" stroke-linejoin="round">${badge}</g><g fill="${j%3===1?ink:cream}" stroke="${ink}" stroke-width="2">${badge}</g><g transform="translate(6 6) scale(.88)" stroke="${j%3===1?cream:ink}" fill="none" stroke-width=".9" stroke-dasharray="2 2">${badge}</g><circle cx="50" cy="44" r="22" fill="${alt}" opacity=".65"/><g transform="translate(25 18)">${icon(sym,50).replace('currentColor',j%3===1?cream:ink).replace('1.8','1.5')}</g><text font-family="Georgia" font-size="8" letter-spacing="1.8" font-weight="bold" fill="${j%3===1?cream:ink}" x="51" y="79" text-anchor="middle">${word}</text>`)
}
if(j<14)return svg(100,100,`<g transform="translate(8 8)">${[cream,c].map((v,i)=>icon(sym,84).replace('currentColor',v).replace('1.8',i?'1.5':'4').replace('fill="none"',i?'fill="'+cream+'"':'fill="'+cream+'"')).join('')}</g>`)
if(j<18){let width=Math.max(32,Math.min(2300,Math.round(ratio*42)));return svg(width,42,`<clipPath id="rip"><path d="M1 0H${width-1}l-4 6 5 6 -4 6 3 7 -4 4 5 5 -4 8H0L4 37L0 31L4 22L1 15L6 9Z"/></clipPath><g clip-path="url(#rip)"><rect width="${width}" height="42" fill="${c}"/><g opacity=".45" stroke="#fff3d9">${seq(Math.ceil(width/14)+2,i=>j===14?`<path d="M${i*16} -4l-25 50" stroke-width="6"/>`:j===15?`<path d="M${i*14} 0v42M0 ${i*14}h${width}" stroke-width="2"/>`:j===16?`<circle cx="${14*i}" cy="${i%2?12:30}" r="3" fill="white"/>`:'')}</g></g>`)}
if(j===22)return svg(144,110,`<g fill="none" stroke="${c}" stroke-width="2.4"><circle cx="55" cy="55" r="51"/><circle cx="55" cy="55" r="45"/><path d="M7 43H103M7 67H103"/>${seq(4,i=>`<path d="M94 ${32+11*i}q13 -7 25 0t24 0"/>`)}</g><g text-anchor="middle" fill="${c}" font-family="monospace" font-weight="bold"><text x="55" y="35" font-size="15">${word}</text><text x="55" y="61" font-size="16">16 MAY 26</text><text x="55" y="85" font-size="15">★ AIR ★</text></g>`)
if(j===23)return svg(100,122,`<rect x="4" y="4" width="92" height="114" fill="${cream}" stroke="${cream}" stroke-width="6" stroke-dasharray="5 4"/><path d="M10 10H90V112H10Z" fill="${c}"/><g transform="translate(18 18)">${icon(s===8?"cherry":symbols[s][0],64).replace('currentColor',cream).replace('1.8','1')}</g><text x="50" y="99" font-size="13" fill="white" text-anchor="middle">${word} · 80</text>`)
if(j===20)return svg(260,103,`<path fill="${s===1?'#e4b272':cream}" d="M0 0H260V40a11 11 0 0 0 0 22V103H0V62a11 11 0 0 0 0 -22Z"/><g stroke="${c}" fill="none"><rect x="8" y="7" width="244" height="89"/><path stroke-dasharray="4 3" d="M199 0V103"/><path d="M8 30H199M8 74H199"/></g><g fill="${c}" font-family="monospace"><text x="19" y="23" font-size="13" letter-spacing="2">${s>=9?'ADMIT 1':'COASTAL'} · ${word}</text><text x="19" y="61" font-size="25" font-weight="bold">${s>=9?['FOREST WALK','FRESH BREAD','MOON PASS','LIVE SHOW'][s-9]:'Nº 0516 → SEA'}</text><text x="19" y="90" font-size="12">ONE WAY　 /　 09:35</text><text transform="translate(234 87) rotate(-90)" font-size="18">A 0826</text></g>`)
return svg(210,76,`<rect x="2" y="2" width="206" height="72" rx="${j===21?30:2}" fill="${j===19?'#efce8a':cream}"/><rect x="7" y="7" width="196" height="62" rx="${j===21?26:1}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="${j===19?'5 3':'0'}"/><text x="105" y="26" text-anchor="middle" fill="${c}" font-size="12" letter-spacing="3">${word}　${j-17}</text><path stroke="${c}" d="M30 56H180"/>`)
}
