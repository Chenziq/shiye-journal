const collections=[
 ['海风旅行','COASTAL JOURNAL',5,'#225969','#254b58','#eab75b','#f8f3df','#deebe9','海蓝帆布 · 航海信纸','海风旅行手记'],
 ['林间采集','FOREST NOTES',9,'#416341','#355a3c','#e0b865','#f1f5dc','#e0ead8','苔绿棉麻 · 植物标本纸','森林散步簿'],
 ['猫咪烘焙','BAKE CLUB',10,'#9b4826','#963f29','#ffc577','#fff1d6','#ffe6ca','焦糖条纹 · 黄油菜单纸','猫咪面包房'],
 ['草莓野餐','PICNIC CLUB',8,'#c63b63','#e9839d','#a4cffb','#fffefd','#ffe6eb','草莓格纹 · 粉色方眼纸','草莓野餐日记'],
 ['月光星图','LUNAR ATLAS',11,'#5b468d','#352c68','#dfbcff','#f1edff','#e8def9','银河渐变 · 星轨点阵纸','月亮观察室'],
 ['复古唱片','STEREO  45',12,'#2648ac','#15379b','#ff6937','#fffdf1','#dfe8ff','钴蓝撞色 · 唱片索引纸','我的音乐周刊']
].map(([name,en,set,accent,cloth,trim,paper,soft,desc,title],id)=>({name,en,set,accent,cloth,trim,paper,soft,desc,title,id}))
const sets=[1,2,4,5],themeFor=k=>collections[k]||collections[3]
const badges=[
'红蘑菇 橡果 蕨叶 松树 木屋 蜗牛 小雏菊 瓢虫 树林 野花 松鼠 蝴蝶 露营 山野',
'面包猫 吐司 可颂 咖啡杯 荷包蛋 布丁 法棍 甜甜圈 打蛋器 蛋糕 手套 黄油 饼干 餐叉',
'土星 弯月 闪光星 飞碟 望远镜 流星 水晶球 星座 轨道 火箭 星云 夜晚 钻石 灯笼',
'黑胶 磁带 耳机 音符 闪电 复古音箱 键盘 笑脸 麦克风 吉他 唱片机 耳塞 广播 话筒'
]
const moreIcon=['trees flower-2 squirrel bug tent mountain','cooking-pot cake-slice hand sandwich cookie utensils','orbit rocket cloud-moon moon diamond lamp','mic guitar disc-3 headphones radio audio-lines'].map(a=>a.split(' '))
sets.forEach((k,i)=>{let t=collections[k];series.push(t.name);palette.push(t.accent)
names.push(...(badges[i]+' 图案胶带 格纹胶带 彩点胶带 纯色胶带 手写签 便签 纪念券 价签 圆戳 邮票').split(' ').map(v=>t.name+' '+v))})
const obj=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>',dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,boxy=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`,lineP=(d,c,w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,place=(body,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`
const gold='#ffcc60',butter='#fff3cc',fir='#486936',rust='#c4482c',toffee='#b66330',cocoa='#683926',lilac='#bd9cf8',indigo='#433275',cobalt='#2046b9',orange='#ff6232',black='#1e2040'
function motif(i,j){
let star=obj('M50 4Q57 44 91 50Q55 56 50 96Q43 55 9 50Q45 44 50 4Z',gold)
let artSets=[
[
obj('M39 43L30 83Q46 96 69 83L60 43Z',butter)+obj('M6 51Q42 -36 94 51Q55 72 6 51Z',rust)+[dot(31,36,6,butter),dot(55,25,8,butter),dot(70,43,5,butter)].join('')+face(49,72,.6),
obj('M22 40Q21 83 50 90Q78 81 79 40Z','#c7803f')+lineP('M49 31Q45 8 61 8',cocoa,7)+obj('M13 44Q15 4 74 24Q86 28 87 44Z',cocoa)+lineP('M35 54Q35 63 42 70',butter),
lineP('M15 94L80 13',fir,3)+seq(5,k=>place(obj('M0 0Q-26 -6 -18 -28Q0 -21 0 0M0 0Q11 -20 34 -12Q26 4 0 0',k%2?'#89a758':'#668943'),25+k*12,81-k*15,1-k*.11,4)),
boxy(44,62,12,32,cocoa)+obj('M50 4L23 39H32L14 61H27L7 81H93L73 61H86L68 39H77Z',fir)+lineP('M33 43L49 30L67 43M27 63L49 49L72 63','#aec87c'),
boxy(16,41,68,45,butter)+boxy(65,17,9,19,cocoa)+obj('M6 47L49 10L94 47Z',rust)+boxy(26,56,18,30,cocoa)+boxy(55,57,17,15,gold),
obj('M8 80Q30 66 65 64Q66 31 86 44Q103 59 79 80Z','#9cb96c')+dot(37,54,27,'#eeae64')+lineP('M17 55Q38 26 52 53Q56 70 33 65Q25 60 35 52',cocoa)+lineP('M73 43L68 23M83 43L90 24',fir)+dot(67,22,4,black)+dot(90,22,4,black),
blossom('#fff6c7')+face(50,51,.55),
dot(51,29,20,'#35302a')+dot(50,57,32,rust)+lineP('M50 29V88','#35302a',3)+seq(4,k=>dot(37+26*(k%2),47+18*Math.floor(k/2),6,'#35302a'))
],[
obj('M14 46L18 10L39 28Q53 24 63 28L83 10L87 44Q102 88 50 89Q-4 87 14 46Z','#f3b267')+obj('M34 30L38 45L45 28M57 27L66 44L68 29',toffee)+face(50,55,1.17)+lineP('M20 62L7 59M20 67L8 70M80 62L93 59M80 67L92 70',cocoa,2),
obj('M17 43C-8 -2 113 -2 83 43V89H17Z','#d88c44')+obj('M24 40C1 9 98 5 76 41V81H24Z',butter)+boxy(34,36,32,26,gold),
obj('M10 75Q-1 11 49 19Q101 12 90 75Q50 38 10 75Z','#e89837')+obj('M28 62L24 23Q47 3 76 23L71 63Z',gold)+obj('M39 61L32 17Q50 11 68 17L61 61Z','#eb9e38'),
dot(77,55,16,butter)+dot(77,55,8,toffee)+obj('M11 35H76Q82 89 44 87Q8 88 11 35Z','#f6d198')+boxy(13,30,61,13,cocoa,8)+lineP('M32 21Q23 18 32 9M53 21Q44 17 53 7',cocoa)+face(43,59,.9),
obj('M13 42Q11 15 40 18Q67 -2 82 32Q106 51 80 73Q55 99 39 82Q-8 89 13 42Z','#fffef5')+dot(50,53,22,gold)+face(50,51,.78),
obj('M25 37Q50 23 75 37L86 78Q47 94 14 78Z',gold)+obj('M20 40Q52 54 78 40L73 29Q50 20 25 29Z',toffee)+dot(50,19,10,rust)+face(48,64,.84),
place(boxy(33,1,33,98,'#eab263',17)+seq(4,k=>lineP('M38 '+(18+k*19)+'l16 6',butter,5)),42,-19,1,36),
dot(50,50,41,toffee)+dot(50,48,37,'#ff9c97')+dot(50,48,14,butter)+seq(10,k=>place(lineP('M-5 -27h9',k%2?gold:butter,4),50,48,1,k*36))
],[
dot(50,51,33,lilac)+lineP('M20 50C-41 111 143 14 82 44',gold,7)+dot(65,33,5,'#eee1ff'),
obj('M68 9A42 42 0 1 0 91 65A36 36 0 0 1 68 9Z',gold)+place(star,54,14,.38),
star+place(star,62,0,.37)+place(star,0,60,.31),
dot(50,43,26,'#a7ddfe')+obj('M5 56Q44 30 95 56Q77 86 22 75Z',lilac)+seq(4,k=>dot(24+k*17,60,4,gold)),
lineP('M45 47L25 91M45 47L65 90M45 47L45 88',indigo,6)+place(boxy(0,0,76,26,lilac)+boxy(56,-6,18,38,gold),9,45,1,-27),
lineP('M21 76L76 22M36 84L81 37M13 62L46 32',lilac,5)+place(obj(starD,gold),42,3,.57),
dot(49,44,36,'#c7aeff')+place(star,21,15,.57)+boxy(21,74,58,16,indigo),
lineP('M9 26L29 51L53 46L69 72L90 33',indigo)+[[9,26],[29,51],[53,46],[69,72],[90,33]].map(([x,y])=>dot(x,y,6,gold)).join('')
],[
dot(50,50,43,black)+[37,30,25].map(r=>`<circle cx="50" cy="50" r="${r}" stroke="#59567d" fill="none"/>`).join('')+dot(50,50,17,orange)+dot(50,50,4,butter),
boxy(4,18,92,65,orange,7)+boxy(12,25,76,41,butter)+boxy(17,37,66,20,black,10)+dot(29,47,7,butter)+dot(71,47,7,butter)+obj('M23 82L31 70H70L78 82Z',cobalt),
lineP('M13 59C5 -3 95 -3 87 59',cobalt,10)+boxy(7,48,25,39,orange,9)+boxy(68,48,25,39,orange,9),
obj('M27 66V26L84 12V62H76V32L35 42V72Z',cobalt)+dot(22,74,14,cobalt)+dot(70,63,14,cobalt),
obj('M41 7H83L57 42H79L24 95L37 57H15Z',gold),
boxy(16,7,68,86,cobalt)+dot(51,29,11,gold)+dot(51,65,21,black)+dot(51,65,11,orange),
boxy(9,23,82,54,orange)+seq(7,k=>boxy(12+11*k,30,10,40,butter,0))+seq(5,k=>boxy(18+11*(k+(k>1?1:0)),30,6,23,black,0)),
dot(50,50,43,gold)+lineP('M35 28V42M64 28V42M25 57Q52 91 75 57',black,6)
]]
return artSets[i][j]
}
function newArt(id,col,ratio){
 const i=Math.floor(id/24)-9,j=id%24,t=collections[sets[i]],c=col||t.accent
 if(j<8)return svg(114,114,`<defs><filter id="edge" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="a"/><feFlood flood-color="#fffef7"/><feComposite in2="a" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g transform="translate(7 7)" filter="url(#edge)" stroke="${[ '#523b28',cocoa,indigo,black][i]}" stroke-width="${i===3?1:2}" stroke-linejoin="round">${motif(i,j)}</g>`)
 if(j<14)return svg(100,100,dot(50,50,46,'#fff')+dot(50,50,42,j%2?c:t.trim)+place(icon(moreIcon[i][j-8],55).replace('currentColor',j%2?'#fff':t.cloth),22,22))
 if(j===14){const width=Math.min(2600,Math.max(24,Math.round(42*ratio)))
 return svg(width,42,`<defs><pattern id="repeat" width="44" height="42" patternUnits="userSpaceOnUse">${boxy(0,0,44,42,col||t.soft,0)}${place(motif(i,[2,1,2,3][i]),4,3,.36)}</pattern></defs><rect width="${width}" height="42" fill="url(#repeat)"/>`)}
 if(j===23)return svg(100,122,`<rect x="5" y="5" width="90" height="112" fill="#fffced" stroke="#fffced" stroke-width="7" stroke-dasharray="6 4"/>${boxy(10,10,80,102,c,0)}${dot(50,50,34,t.paper)}${place(motif(i,0),21,21,.58)}<text x="50" y="103" fill="white" font-family="Georgia" font-size="12" text-anchor="middle">${t.en.split(' ')[0]}</text>`)
 return null
}
const sceneCache={}
function scenery(k){
 if(k===clothThemeId)return clothCover
 if(sceneCache[k])return sceneCache[k]
 if(k===0)return sea()
 if(k===3)return picnic()
 const r=rnd(373),m=(j,x,y,z,a=0)=>place(motif(sets.indexOf(k),j),x,y,z,a),letter=(x,y,z,c,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Georgia" font-weight="bold" font-size="${z}">${t}</text>`
 let s=''
 if(k===1)s=boxy(0,0,500,365,'#b1dacb',0)+dot(294,88,53,'#fff1a5')+obj('M0 76L132 33L281 144L392 56L500 118V290H0','#709c85')+obj('M0 45L151 122L280 159L500 89V300H0','#527b70')+seq(32,()=>m(3,r()*545-60,61+65*r(),.6+r()))+obj('M0 215Q330 160 500 206V365H0Z','#b4c962')+obj('M290 191C108 244 412 260 140 365H367C427 249 189 238 290 191Z','#f5d892')+m(4,215,84,1.45)+boxy(304,183,26,20,'#ffe582')+lineP('M317 183V203M304 193H330',cocoa,2)+seq(14,i=>boxy(43+i*13,208-r()*12,9,37,'#fff2c2'))+boxy(38,222,193,6,'#f7e199')+seq(100,()=>place(blossom(r()>.6?'#fff':'#ffcb61'),r()*506,249+r()*119,r()*.2+.04))+seq(6,i=>m(3,i<3?-120+i*48:542-i*25,-37+r()*90,2.6))+obj('M0 309Q69 237 189 365H0M375 365Q423 249 500 277V365Z','#396244')+m(0,13,243,1.12,-12)+m(0,102,282,.66,12)+m(2,400,230,1.26,9)+m(6,432,294,.62)
 if(k===2)s=boxy(0,0,500,365,'#f6d69b',0)+seq(13,i=>boxy(0,i*31,500,2,'#eabb80'))+boxy(42,73,420,252,cocoa)+boxy(55,78,261,227,'#ceefe8')+boxy(327,86,122,275,'#ba552c')+boxy(340,113,96,157,'#a9d7d1')+boxy(340,284,96,58,cocoa)+boxy(347,291,82,44,'#d06c35')+boxy(56,207,258,99,'#ffe2a5')+boxy(58,241,255,12,cocoa)+boxy(181,73,10,164,cocoa)+boxy(54,155,262,10,cocoa)+seq(5,i=>m([2,1,6,5,7][i],60+50*i,194,.48))+seq(4,i=>m([1,2,7,1][i],61+61*i,251,.54))+boxy(30,296,292,16,cocoa)+boxy(0,0,500,43,'#9d4128')+letter(250,31,27,butter,'B A K E   C L U B')+seq(12,i=>boxy(i*42-1,46,42,58,i%2?'#fff2d3':'#e57047',1)+dot(20+42*i,102,21,i%2?'#fff2d3':'#e57047'))+place(boxy(0,0,74,37,butter)+letter(37,24,17,cocoa,'OPEN'),350,161,1,-8)+dot(346,255,8,gold)+boxy(0,353,500,12,'#c18667')+m(0,60,227,1.39)+m(3,204,268,.88)
 if(k===4)s=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#191945"/><stop offset=".55" stop-color="#6758af"/><stop offset="1" stop-color="#f0acd0"/></linearGradient></defs>`+boxy(0,0,500,365,'url(#sky)',0)+seq(280,()=>dot(500*r(),295*r(),r()*1.4+.2,'#f6e7ff'))+m(1,296,22,1.44)+m(7,35,30,.95)+m(5,176,14,.54)+seq(10,()=>m(2,r()*460,220*r(),r()*.19+.06))+obj('M0 220L80 164L200 245L317 200L353 212L429 150L500 200V365H0','#605599')+obj('M0 208L112 236L145 212L277 268L500 188V365H0','#37386e')+obj('M0 269Q208 238 500 275V365H0Z','#9384d5')+seq(45,()=>boxy(500*r(),267+r()*100,9+r()*45,1.8,'#d5bbef'))+obj('M0 248Q111 223 319 365H0M325 365L500 265V365Z','#1c224a')+m(4,82,143,1.5)+seq(6,i=>place(obj('M50 0L12 82H42V99H58V82H88Z','#1a1b40'),360+i*25,289-r()*74,.6+.66*r()))
 if(k===5)s=boxy(0,0,500,365,gold,0)+seq(9,i=>obj('M'+i*80+' 0l-164 365h33L'+(i*80+33)+' 0Z','#ffe08e'))+place(boxy(8,12,372,257,black,16)+boxy(0,0,372,257,cobalt,16)+boxy(14,14,344,226,orange,12)+m(0,18,6,2.42)+dot(312,62,21,black)+lineP('M314 59L296 155L245 197','#ffe7b5',10)+lineP('M261 185L235 204',black,16)+dot(329,214,10,butter)+dot(303,214,10,gold),42,77,1,-8)+m(1,294,208,1.7,14)+m(4,364,7,1.03,13)+m(7,25,15,.75,-12)+letter(116,341,23,black,'PLAY   /   45')
 return sceneCache[k]=svg(500,365,s)
}
function edition(k){
 if(k===clothThemeId)return clothEdition()
 if(k===0)return sample()
 if(k===3)return sweetBook()
 const t=themeFor(k),i=sets.indexOf(k)
 const S=(j,x,y,w,a=0,opts={})=>piece(t.set*24+j,x,y,w,a,opts),T=(str,x,y,z,w,a=0,opts={})=>txt(str,x,y,z,w,a,{color:t.accent,...opts})
 const titles=['松林里的小屋','面包出炉啦','月亮值班中','倒带到夏天']
 const diary=['路过一间红屋顶的小木屋，\n屋前的雏菊开了一大片。\n\n捡到两颗橡果，\n一颗留给路过的松鼠。','拐角的面包房开门了。\n橱窗里有刚烤好的可颂，\n还有一只晒太阳的猫。\n\n今天的咖啡，加一份布丁。','今晚的月亮像一小瓣柚子。\n把望远镜搬到阳台，\n等一颗流星经过。\n\n晚安，明天见。','去唱片店躲了一场阵雨。\n试听机里循环着一首老歌，\n前奏刚响就想起了你。\n\n雨停之前，再听一遍。']
 let a=page(t.title,[T(t.en,221,61,28,340,i===3?0:-3,{font:i===3?5:4,bold:true,align:'center'}),photo(215,232,333,267,i%2?3:-4,'print'+k),S(14,214,103,128,-7),S(1,69,126,78,-20),S(23,346,358,82,12),S(20,196,452,244,i%2?-5:6),S(0,318,487,114,14),S(2,76,510,81,-13),T(['BOTANICAL   /   01','FRESH  BAKED','NIGHT   /   01','SIDE   A'][i],219,347,14,235,i%2?3:-4,{font:5,align:'center',bold:true})],[2,3,0,2][i])
 let b=page(titles[i],[T(['APR  18  /  08:20','SUN  /  10:30','23 : 47    CRESCENT','VOL.  07     33 RPM'][i],211,68,17,296,0,{font:5,bold:true}),S([6,3,2,3][i],365,74,65,9),el('line',188,145,246,10,-1,{color:t.trim}),T(titles[i],224,119,40,321,-2,{font:[6,0,8,7][i],bold:i===1}),T(diary[i],230,279,20,321,0,{line:2,color:'#3c3543'}),S([5,2,0,2][i],323,453,136,9),S(15,139,475,155,-6,{opacity:.4}),T(['林间观察员','一口幸福','Good night','REPLAY ↻'][i],139,471,20,162,-6,{bold:true,align:'center'}),S([1,4,6,4][i],193,522,54,13)],1)
 if(k===2){
 a.items[0]=T('B A K E   C L U B',220,57,22,333,0,{font:4,bold:true,align:'center'})
 a.items[1]=photo(213,230,356,272,0,'print2')
 a.items[2]=S(14,317,101,99,12);a.items[3]=S(1,68,98,80,-15)
 a.items[4]=S(3,334,343,90,9)
 a.items[5]=S(20,209,457,261,-5)
 a.items[8]=T('Fresh out of the oven',214,346,17,248,0,{font:4,italic:true,align:'center'})
 b.items.splice(5,3,el('mat',191,465,239,126,-3,{color:'#fffaf0'}),T('BAKE   /   001',191,425,14,205,-3,{align:'center',font:5,bold:true}),T('CROISSANT    × 1\nCOFFEE       × 1\nPUDDING      × 1',211,479,15,223,-3,{font:5}),S(5,339,450,118,6),S(2,299,505,87,9))
 }
 if(k===4){
 a.items[0]=T('L U N A R   A T L A S',224,61,20,351,0,{font:4,align:'center'})
 a.items[1]=photo(225,224,342,251,0,'print4')
 a.items[2]=S(14,304,101,119,5);a.items[3]=S(1,92,112,90,-13)
 a.items[5]=S(7,213,445,179,-11);a.items[6]=S(0,346,489,116,12)
 a.items[7]=S(5,81,427,84,7);a.items[8]=T('NIGHT   /   01',223,333,14,204,0,{font:5,align:'center'})
 a.items.push(T('☾   23 : 47',152,531,18,172,-4,{font:4,italic:true}))
 }
 if(k===5){
 a.items=[T('STEREO',188,73,46,272,0,{font:5,bold:true}),T('45',342,72,44,78,0,{font:5,bold:true,color:orange}),photo(211,240,326,253,0,'print5'),S(4,365,135,85,10),S(15,77,131,91,-36),T('SIDE   A      /      33  RPM',210,351,14,270,0,{font:5,bold:true,align:'center'}),S(1,135,454,158,-11),S(0,296,459,171,10),S(3,356,388,53,8)]
 b.items.splice(5,3,el('mat',229,461,315,124,0,{color:'#ffdd7a'}),T('ON  REPEAT',177,427,19,173,0,{bold:true,font:5}),T('01  Rainy Sunday\n02  Late Summer',184,482,16,186,0,{font:5}),S(2,329,463,101,0))
 }
 let c=page('留给明天',[T('________  /  ________',208,58,15,298,0,{font:5}),S(14,226,139,102,-6),S(0,350,486,102,8)],2)
 c.items.splice(1,0,photo(219,261,280,236,-3))
 return {...newbook(t.title,[a,b,c,page('自由页',[],0)]),skin:k}
}
let themeKey='',choice=3
function applyColors(k){
 const t=themeFor(k),key=book.id+'/'+k
 if(themeKey!==key){
 themeKey=key;seriesNo=t.set;filter=''
 document.body.dataset.theme=k
 for(const a of ['accent','soft','cloth','trim','paper'])document.body.style.setProperty('--'+a,t[a])
 $('themeBtn').innerHTML=icon('palette',18)+'主题<span> · '+t.name+'</span>'
 $('themeBtn').title='切换主题'
 }
 updateCoverLid(book)
}
function borderArt(c,t){
 c.save();c.strokeStyle=t.accent;c.fillStyle=t.accent;c.globalAlpha=.47;c.lineWidth=1.25
 const k=t.id
 const stroke=(x,y,u,v)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 if(k===1){
 c.strokeRect(19,18,412,564);c.strokeRect(23,22,404,556)
 for(let j=0;j<2;j++){c.save();if(j){c.translate(450,600);c.rotate(Math.PI)}
 stroke(13,91,66,13);for(let a=0;a<7;a++){c.beginPath();c.ellipse(18+a*7,83-a*10,3,10,a%2?.08:1.23,0,7);c.fill()}c.restore()}
 }else if(k===2){
 c.setLineDash([4,4]);c.strokeRect(19,23,412,554);c.setLineDash([])
 for(let j=0;j<21;j++){c.fillStyle=j%2?'#e8ae58':t.accent;c.fillRect(15+j*20,8,20,8);c.fillRect(15+j*20,584,20,8)}
 }else if(k===4){
 let r=rnd(130)
 for(let a=0;a<56;a++){let x=r()*450,y=a%2?12+r()*19:566+r()*22;c.beginPath();c.arc(x,y,1+r(),0,7);c.fill();if(a%4===0){stroke(x-5,y,x+5,y);stroke(x,y-6,x,y+6)}}
 for(let j=0;j<2;j++){c.beginPath();c.ellipse(227,j?599:0,218,27,0,0,7);c.stroke()}
 }else if(k===5){
 for(let j=0;j<22;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){c.fillStyle=b?t.accent:t.trim;c.fillRect(16+j*19+(a?9.5:0),10+b*561+a*9.5,9.5,9.5)}
 }else if(k===0){
 for(let y of [19,579]){c.beginPath();for(let i=22;i<428;i++)c.lineTo(i,y+2.4*Math.sin(i*.22));c.stroke()}
 }else if(k===clothThemeId){
 c.setLineDash([3,4]);c.strokeRect(19,18,412,564)
 c.setLineDash([]);for(let i=0;i<5;i++){let x=31+i*9;stroke(x-2,33,x+2,37);stroke(x+2,33,x-2,37)}
 }else if(k===3){
 for(let j=0;j<41;j++){c.beginPath();c.arc(24+j*10,17,1.3,0,7);c.fill();c.beginPath();c.arc(24+j*10,582,1.3,0,7);c.fill()}
 }
 c.restore()
}
function themes(){
 if(busy||!book)return
 stopInk();closePanel();deselect();choice=book.skin
 popup('手账主题',`<div class="collectionGrid">${[clothThemeId,3,1,4,0,2,5].map(k=>{let t=collections[k];return `<button class="collection" data-k="${k}" style="--sw:${t.cloth};--p:${t.soft};--r:${t.trim}" onclick="chooseTheme(${k})"><div class="mini"><div class="miniBook"><img src="${scenery(k)}" alt=""><small>${t.en}</small></div><img class="diecut" alt="" src="${art(t.set*24)}"></div><b>${t.name}</b><small>${t.desc}</small>${k===book.skin?'<em>当前</em>':''}</button>`}).join('')}</div><div id="match"></div><p>应用主题会更换本册装帧和桌面，保留已写内容与贴纸。新建同款会另存一本带示例页的手账。</p><div class="row"><button class="box" onclick="useTheme(false)">应用到本册</button><button class="primary" onclick="useTheme(true)">新建同款 ${icon('plus',16)}</button></div>`)
 $('modal').classList.add('wardrobe');chooseTheme(choice)
}
function chooseTheme(k){
 choice=k;let t=collections[k]
 all('.collection').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.k)===k))
 $('match').innerHTML='<b>'+t.name+'</b>'+[0,1,2,3,4,5,6,7].map(j=>'<img alt="" src="'+art(24*t.set+j)+'">').join('')
}
function useTheme(fresh){
 let t=collections[choice];hide()
 if(fresh){let b=edition(choice),n=state.books.filter(x=>x.title.startsWith(b.title)).length;if(n)b.title+=' · '+(n+1);state.books.push(b);switchBook(state.books.length-1)}
 else if(book.skin!==choice){checkpoint();book.skin=choice;update();flush()}
 clothGroup=0
 seriesNo=t.set;filter=''
 if(!reduce.matches)$('book').animate([{opacity:.72,translate:'0 7px'},{opacity:1,translate:'0 -3px',offset:.76},{opacity:1,translate:'0 0'}],{duration:410})
 toast(fresh?'新手账已放入书架':'已应用「'+t.name+'」')
}
