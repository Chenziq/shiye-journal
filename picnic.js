const sweetNames='糯米兔 草莓 奶油蛋糕 粉色蝴蝶结 软糖小花 奶酪星星 心动爱心 云朵 蓝莓蝴蝶结 奶油小熊 草莓牛奶 樱桃 格纹爱心 小太阳 粉格胶带 蓝格胶带 花花胶带 奶黄胶带 小标签 手写便笺 甜品券 心愿签 纪念戳 兔兔邮票'.split(' ')
series.push('草莓野餐');palette.push('#d45674');names.push(...sweetNames.map(n=>'草莓野餐 '+n))
const face=(x,y,r=1)=>`<g transform="translate(${x} ${y}) scale(${r})" stroke="none" fill="#573c37"><ellipse cx="-12" rx="2.6" ry="3.8"/><ellipse cx="12" rx="2.6" ry="3.8"/><path d="M-4 4Q-2 9 0 5Q2 9 4 4" fill="none" stroke="#573c37" stroke-width="1.8" stroke-linecap="round"/><g fill="#ff9caa"><ellipse cx="-19" cy="6" rx="6" ry="3.9"/><ellipse cx="19" cy="6" rx="6" ry="3.9"/></g></g>`
const berry=`<path fill="#f95969" d="M49 26C13 10 7 46 24 69Q50 108 75 69C92 47 85 12 49 26Z"/><path fill="#92c46a" d="M49 21Q30 -1 29 14L38 24Q5 27 21 35L43 33Q49 55 55 33Q92 40 79 30L60 23Q76 5 57 12Z"/><path stroke="#fff6ba" stroke-width="3.5" d="M31 44l1 4M62 47l2 4M49 54v4M38 65l2 3M59 70l-2 4M74 37l-1 4"/>`
const blossom=(c='#fff9e9')=>seq(6,i=>`<ellipse transform="rotate(${i*60} 50 50)" cx="50" cy="27" rx="15" ry="19" fill="${c}" stroke="none"/>`)+`<circle cx="50" cy="50" r="15" fill="#ffd354" stroke="none"/>`
const heart=`M50 88Q-6 52 13 25Q29 4 50 30Q73 5 88 26Q104 53 50 88Z`
const bow=(c='#fd94af')=>`<g fill="${c}"><path d="M44 46Q28 76 12 73L22 84L20 94Q45 87 48 51M53 49Q65 87 85 90L82 78L93 73Q70 72 57 47"/><path d="M47 36Q6 -7 8 29L7 52Q11 70 47 47M55 36Q95 -7 92 29L93 52Q89 70 55 47"/><path d="M26 32L45 41L29 46M74 32L55 41L72 46" fill="none"/><rect x="41" y="30" rx="7" width="18" height="22"/></g>`
const bunny=`<path fill="#fffdf5" d="M19 47C3 6 26 -8 39 33Q51 30 59 33C69 -9 96 5 81 46C103 64 89 92 51 92C8 93 -2 65 19 47Z"/><path fill="#ffa8b0" stroke="none" d="M23 41Q14 9 26 22L33 37M66 36Q82 5 75 31L72 40"/>${face(50,60,1.25)}`
const starD='M49 6Q55 4 64 31L90 35Q99 39 78 57L78 86Q75 94 50 78Q20 97 22 80L25 58Q-8 34 14 33L34 31Z'
const cake=`<path fill="#f9ce87" d="M12 51L52 20L90 42V80Q66 92 12 84Z"/><path fill="#f68d99" d="M12 62Q68 69 90 58V68Q62 80 12 72Z"/><path fill="#fffef3" d="M10 49L53 18Q91 21 91 43Q93 63 78 54Q71 68 62 56Q52 73 42 57Q32 68 25 56Q7 63 10 49Z"/><g transform="translate(31 -1) scale(.48)" stroke-width="5">${berry}</g>`
const bear=`<path fill="#dca474" d="M15 43C-7 23 20 7 33 24Q53 17 68 24C88 5 103 31 85 45C106 103 -6 102 15 43Z"/>${face(50,55,1.27)}`
const doodles=[bunny,berry,cake,bow(),blossom('#ff8aa9')+face(50,49,.5),`<path d="${starD}" fill="#ffe572"/>${face(50,51,.85)}`,`<path fill="#ff8aa7" d="${heart}"/><path stroke="#fffdf1" stroke-width="5" d="M22 39Q23 26 34 28"/>`,`<path fill="#fff" d="M26 40C30 5 74 18 72 41C98 33 104 74 78 75H22Q-6 69 9 48Q15 40 26 40Z"/>${face(50,53)}`,bow('#9ec6f3'),bear,`<path fill="#ffacc0" d="M19 35L34 12H73L85 35V87H19Z"/><path fill="#fffaf1" d="M19 35H63V87H19ZM34 12H73L63 35H19Z"/><g transform="translate(20 40) scale(.4)" stroke-width="5">${berry}</g>`,`<path d="M27 65Q64 32 59 9L73 58" stroke="#5e8743" fill="none" stroke-width="5"/><path fill="#8dc477" d="M59 12Q14 0 19 25Q36 33 59 12Z"/><circle cx="25" cy="71" r="19" fill="#ef5867"/><circle cx="73" cy="64" r="19" fill="#ff6478"/><path stroke="white" stroke-width="4" d="M14 68l4-5M62 62l5-6"/>`,`<path fill="#99c2ef" d="${heart}"/>${face(50,48)}`,seq(9,i=>`<path stroke="#e59b41" stroke-width="4" transform="rotate(${40*i} 50 50)" d="M50 6V14"/>`)+`<circle cx="50" cy="50" r="28" fill="#ffdf72"/>${face(50,48,.88)}`]
const inked=(a,sw=2.7)=>`<g stroke="#6b453e" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${a}</g>`
function stickerSVG(i){return svg(112,112,`<defs><filter id="st" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d"/><feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g transform="translate(6 6)" filter="url(#st)">${inked(doodles[i])}</g>`)}
function picnic(){
const r=rnd(33),item=(s,x,y,k,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`
return svg(500,365,`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#83c9f5"/><stop offset="1" stop-color="#e2f7ff"/></linearGradient><pattern id="ging" patternUnits="userSpaceOnUse" width="42" height="34"><rect width="42" height="34" fill="#fff8ea"/><path d="M11 0V34M0 8H42" stroke="#ff627d" stroke-width="19" opacity=".46"/></pattern></defs>
<rect width="500" height="365" fill="url(#sky)"/>
<g fill="#fffef2"><path d="M0 97C45 39 69 93 69 93C111 70 108 112 142 107L175 119H0M500 74Q465 36 428 63Q394 7 352 63Q325 48 308 79Q273 77 272 96H500Z"/>${seq(8,i=>`<ellipse cx="${r()*500}" cy="${114+r()*53}" rx="${r()*57}" ry="4"/>`)}</g>
<path fill="#97c998" d="M0 152Q79 107 251 178Q419 116 500 146V365H0Z"/><path fill="#adce60" d="M0 178Q104 136 252 185Q441 160 500 148V365H0Z"/>
${seq(47,i=>`<circle cx="${r()*500}" cy="${162+r()*16}" fill="${pick(['#79b457','#72aa55','#5a9847'],i)}" r="${r()*14+5}"/>`)}
<path fill="#bbdb70" d="M0 201Q152 163 500 195V365H0Z"/>
${seq(370,i=>`<ellipse cx="${r()*500}" cy="${188+r()*177}" rx="${r()*6}" ry="${r()*3}" fill="${pick(['#91ba4b','#dbea93','#fafaad','#fffef4','#efa359'],i)}"/>`)}
<path d="M108 235L390 226L515 368H-12Z" fill="url(#ging)"/>
<ellipse cx="262" cy="275" rx="122" ry="20" fill="#b45659" opacity=".25"/>
${item(inked('<path fill="#fffdf3" d="M17 81C-2 134 23 143 48 136C82 143 104 129 81 81Z"/>'+bunny+'<ellipse cx="24" cy="126" rx="17" ry="13" fill="#fffdf3"/><ellipse cx="77" cy="126" rx="17" ry="13" fill="#fffdf3"/>'),126,61,1.5,-6)}
${item(inked(berry,4),168,179,.88,-12)}
${item(inked('<path fill="#dca474" d="M16 77Q-16 143 48 135Q111 145 84 77Z"/>'+bear),286,100,1.18,6)}
${item(inked(bow('#a6cafa'),4),310,200,.47,7)}
<ellipse cx="309" cy="298" rx="78" ry="21" fill="#fffdf1" stroke="#806451" stroke-width="3"/>${item(inked(cake,3.2),256,213,1.03)}
${item(inked(doodles[10]),97,201,.95,-5)}${item(inked(berry),158,279,.53,12)}${item(inked(berry),362,288,.55,-28)}
${item(inked(doodles[6]),276,43,.41,10)}
${seq(28,i=>item(blossom(),i%2?r()*93:398+r()*104,187+r()*163,.09+r()*.25,r()*40))}
${seq(9,i=>item('<path fill="#fff" d="M10 0Q10 9 19 10Q10 11 10 20Q10 11 0 10Q10 9 10 0Z"/>',r()*500,r()*144,.55+r()*.7))}`)
}
function sweetBook(){
const brown='#593b3c',rose='#dd456b',blue='#4675b0',T=(t,x,y,z,w,r=0,o={})=>txt(t,x,y,z,w,r,{color:brown,...o}),S=(i,x,y,w,r=0,o={})=>piece(i+192,x,y,w,r,o)
let left=page('野餐俱乐部',[
el('line',202,74,237,10,-4,{color:'#ffacc7'}),T('Picnic Club',222,51,39,285,-4,{font:4,bold:true,italic:true,color:rose}),S(5,338,50,55,12),S(6,370,75,32,15),
S(14,211,240,356,2,{h:265,opacity:.67}),photo(217,248,323,266,-5,'picnic'),S(15,202,115,112,5,{opacity:.95}),S(3,69,138,83,-21),T('a little sunny break  ♡',222,365,18,267,-5,{font:0,align:'center',color:blue}),S(1,359,341,92,11),
S(2,101,459,128,-8),S(4,153,517,48,8),S(19,285,461,191,5,{h:97}),T('周末的小确幸',288,456,20,172,5,{align:'center',bold:true}),T('草莓  +  好朋友',284,484,17,165,5,{align:'center'}),S(16,278,414,84,-4),S(11,378,505,61,12),T('—  01  —',225,561,13,116,0,{align:'center',color:rose})],3)
let right=page('今天也很甜',[
S(17,155,61,193,-3,{h:35,opacity:.77}),T('05. 16   SAT.',161,62,19,162,-3,{font:5,bold:true}),S(13,338,62,63,-7),S(7,379,69,54,6),
el('line',178,151,254,8,-2,{color:'#ff97b1'}),T('今天也很甜',201,124,44,284,-2,{bold:true}),S(6,320,115,49,12),S(6,355,102,30,-13),
T('带了草莓蛋糕和两瓶牛奶，\n去公园晒了整整一个下午。\n\n草地很软，风刚刚好。\n下次还要一起出来玩！',235,274,21,334,0,{line:1.89}),S(4,381,242,49,9),
S(15,167,456,193,-5,{h:101,opacity:.45}),T('今日份快乐',169,436,22,173,-5,{bold:true,align:'center',color:blue}),T('★ ★ ★ ★ ★',171,473,21,164,-5,{align:'center',color:rose}),S(8,84,402,68,-16),S(0,333,446,147,8),S(1,286,503,68,-22),S(5,400,394,38,13),T('—  02  —',225,561,13,116,0,{align:'center',color:rose})],1)
left.date=right.date='2026-05-16'
return {...newbook('草莓野餐日记',[left,right,sweetTemplate(),page('今日随记',[],2)]),skin:3}
}
function sweetTemplate(){return page('甜甜日常',[txt('我的小日常',228,66,36,323,-3,{color:'#cf4970',bold:true}),piece(197,363,63,60,10),photo(208,251,296,232,-5),piece(206,182,136,125,4),piece(192,355,343,112,7),txt('今天最开心的一件事……',230,437,22,330,0,{color:'#573a37'}),piece(196,87,516,59,-10),piece(207,256,524,146,3)],2)}
