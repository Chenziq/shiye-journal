// Local vector sticker sheets, with slightly irregular colour and pencil edges.
const drawnStart=names.length
const packs=[
 ['毛茸茸','奶油猫 垂耳狗 胖熊猫 小狐狸 牛奶兔 小仓鼠 青蛙 小猪 小鸡 绵羊 考拉 小海豹'],
 ['甜品铺','奶茶 抹茶冰沙 西瓜汁 甜筒 冰棒 草莓牛乳 巧克力曲奇 彩糖甜甜圈 纸杯蛋糕 樱桃布丁 三色团子 小松饼 草莓 三角西瓜 橘子 黄桃 双生樱桃 青苹果 梨子 菠萝 蓝莓 葡萄 半个牛油果 柠檬'],
 ['小日子','拍立得 相机 闹钟 便签 笔记本 彩铅 调色盘 耳机 信封 小雨伞 沙发 台灯 帆布包 毛衣 袜子 毛线球 盆栽 浇花壶 蜡烛 窗户 电话 收音机 小房子 橡皮鸭'],
 ['小情绪','开心 眨眼 哭哭 睡着 害羞 惊喜 生气 得意 期待 放空 大笑 委屈']
]
const pairNames=['抱抱','礼物','星星','晚安','胡萝卜','点心','雨天','爱心','蛋壳','蝴蝶结','嫩叶','小鱼']
packs.forEach(([name,txt],i)=>{const a=txt.split(' ');if(!i)a.push(...a.map((x,j)=>x+pairNames[j]));if(i===3)a.push(...a.map(x=>x+'小花'));series.push('手绘 · '+name);names.push(...a.map(x=>'手绘'+name+' '+x))})
const drawCache=new Map()
function drawCutout(id){
 if(drawCache.has(id))return drawCache.get(id)
 const i=Math.floor((id-drawnStart)/24),j=id%24,q=j%12
 const pink='#ff9dad',milk='#fff8e8',blue='#9dcbe9',y='#ffdc76',ginger='#e99451',leaf='#8fbc78',tan='#edbf90',brown='#ab6446',grape='#b5a3ee',mint='#93d2b4',blush='#ffd3c5',ink='#563c3b',scarlet='#ee6571'
 const P=obj,B=boxy,D=dot,F=face,G=place,L=(d,s=ink,w=2.7)=>lineP(d,s,w),E=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`,H=(x,y,z)=>G(P(heart,scarlet),x,y,z),petal=(c)=>seq(8,k=>G(E(0,-27,14,19,c),50,50,1,k*45)),mix=[pink,blue,y,mint,blush,grape],c=mix[j%6],littleLeaf=G(P('M0 1Q7 -22 29 -12Q25 6 0 1Z',leaf),48,25,.92)
 let content=''
 if(i===0){
 let coat=[milk,tan,milk,ginger,milk,'#f5cd99','#abcf80',pink,y,milk,'#c1c0ce',milk][q]
 const details=[
 P('M15 45L11 12L42 30M55 31L87 12L84 45',coat),
 E(18,51,15,30,brown)+E(82,51,15,30,brown),
 D(23,26,15,ink)+D(77,26,15,ink),
 P('M16 51L12 11L42 34M59 34L88 11L84 49',coat),
 E(33,27,11,24,coat)+E(67,27,11,24,coat)+E(33,24,4,14,blush)+E(67,24,4,14,blush),
 D(24,32,14,tan)+D(76,32,14,tan)+D(24,32,8,pink)+D(76,32,8,pink),
 D(28,32,15,coat)+D(72,32,15,coat),
 P('M18 46Q-2 10 35 27M82 46Q102 10 65 27',scarlet),
 L('M45 31L37 19M50 29L54 14M54 30L65 22',ink,4),
 petal(milk),
 D(18,36,15,coat)+D(82,36,15,coat)+D(18,36,9,blush)+D(82,36,9,blush),
 E(51,73,44,12,coat)]
 let head=details[q]+E(50,56,q===9?31:37,30,q===9?tan:coat)
 if(q===0)head+=L('M20 60L7 58M22 67L9 70M78 60L94 57M78 67L91 71')+P('M39 27Q48 50 51 26M56 27Q61 46 67 30',tan)
 if(q===2)head+=E(33,54,10,12,ink)+E(67,54,10,12,ink)+D(35,53,3,milk)+D(65,53,3,milk)+D(50,64,4,ink)
 else if(q===6)head+=D(29,34,5,ink)+D(71,34,5,ink)+L('M31 55Q50 76 69 55')+D(25,54,5,pink)+D(75,54,5,pink)
 else{
 if(q===3||q===5)head+=P('M16 61Q31 40 50 63Q72 39 84 61Q57 103 16 61Z',milk)
 head+=F(50,55,1.12)
 if(q===7)head+=E(50,64,10,7,blush)+D(46,64,1.5,ink)+D(54,64,1.5,ink)
 if(q===8)head+=P('M41 60L50 56L59 60L50 67Z',ginger)
 if(q===10)head+=E(50,61,6,8,ink)
 if(q===11)head+=L('M24 59L9 54M22 66H6M76 59L91 54M78 66H94')
 }
 content=head
 if(j>=12){
 const prop=[H(24,50,.52),B(27,56,46,35,scarlet)+L('M50 56V90M28 68H71',y,6),G(P(starD,y),26,48,.51),G(motif(2,1),24,46,.53),P('M33 60L63 65L40 96Z',ginger)+L('M46 60L38 49M51 60L55 48',leaf,5),G(cake,25,47,.51),P('M23 71Q50 30 77 71Z',blue)+L('M50 72V94'),H(23,48,.58),P('M22 64L36 73L46 59L60 75L78 62Q75 98 50 94Q22 94 22 64Z',milk),G(bow(grape),24,42,.55),G(motif(0,2),24,44,.55),E(48,71,22,12,blue)+P('M68 70L84 60V82Z',blue)+D(37,69,2,ink)]
 content=E(51,67,29,25,coat)+G(head,7,-1,.85)+prop[q]+E(24,73,8,10,coat)+E(76,73,8,10,coat)
 }
 }else if(i===1){
 const drink=z=>L('M56 32L69 7H85',brown,5)+P('M19 31H81L73 91H27Z',z)+B(15,24,70,12,milk,5)+F(50,54,.86)
 const fruit=z=>L('M50 32L45 10',brown,4)+littleLeaf+P('M50 30Q86 10 85 54Q81 94 50 86Q15 94 14 54Q14 14 50 30Z',z)+F(50,56,.93)
 const scoop=(x,y,c)=>D(x,y,17,c)+F(x,y,.51)
 content=[
 drink(tan)+seq(5,a=>D(33+a*9,80-a%2*6,4,ink)),drink(mint)+D(36,22,11,leaf)+D(51,17,13,milk)+D(62,22,9,milk),
 drink(pink)+G(P('M-19 0A19 19 0 0 0 19 0Z',scarlet),26,15,1,23),
 P('M25 45L51 95L75 45Z',tan)+L('M41 50L60 70M59 49L40 68',brown)+D(50,33,26,pink)+F(50,34,.97)+D(60,10,7,scarlet),
 B(45,57,10,38,tan,5)+B(23,7,54,71,blue,23)+F(50,47,1.1)+L('M34 21L32 32',milk,4),
 motif(1,1).slice(0,0)+B(24,21,52,70,milk,8)+B(30,7,40,18,pink)+G(berry,29,28,.43)+L('M27 77H73',pink,6),
 D(50,50,40,tan)+seq(8,a=>D(50+Math.cos(a*.79)*29,50+Math.sin(a*.79)*29,a%2?4:6,brown))+F(50,49,1.15),
 motif(1,7),P('M21 54H79L70 89H30Z',pink)+P('M21 55Q4 33 30 34Q30 14 52 22Q79 15 75 37Q97 38 79 55Z',milk)+D(54,15,10,scarlet)+F(50,70,.68),motif(1,5),
 L('M50 8V96',brown,5)+scoop(50,72,leaf)+scoop(50,47,milk)+scoop(50,21,pink),
 E(50,69,39,16,ginger)+E(50,56,39,16,tan)+E(50,40,39,18,gold)+B(37,26,23,14,milk)+F(50,56,.7),
 berry,P('M50 8L94 68Q55 105 6 68Z',leaf)+P('M50 8L86 62Q50 91 14 62Z',scarlet)+F(50,51,.94),D(49,55,34,'#ffb14b')+littleLeaf+F(50,56,1),fruit(pink)+L('M50 31Q58 37 56 43'),doodles[11],fruit('#e96e60'),
 P('M32 37Q46 1 64 35Q69 46 81 62Q90 92 50 91Q10 92 20 61Z','#c9dd72')+littleLeaf+F(50,65,1),
 P('M50 50L19 17L43 23L50 6L62 24L81 13L61 50Z',leaf)+E(50,62,30,32,y)+F(50,61,1),
 scoop(33,55,'#8999df')+scoop(65,59,grape)+scoop(51,33,'#8999df')+littleLeaf,
 seq(6,a=>D([29,51,72,41,62,51][a],[37,37,37,57,57,77][a],14,grape))+littleLeaf+F(50,51,.84),
 P('M23 50Q17 9 51 9Q76 10 82 56Q92 91 49 93Q9 91 23 50Z','#bfd882')+D(51,65,17,brown)+F(50,33,.78),
 E(50,52,41,28,y)+littleLeaf+F(48,52,1)
 ][j]
 }else if(i===2){
 const keys=(x,y)=>seq(9,k=>B(x+11*(k%3),y+10*Math.floor(k/3),7,6,milk,2))
 content=[
 B(16,14,68,76,milk)+B(23,20,54,48,blue)+D(58,34,8,y)+P('M23 68L35 42L50 57L61 44L77 68Z',leaf)+H(39,68,.2),
 B(18,19,22,14,milk)+B(9,28,82,54,pink,10)+D(50,55,20,milk)+D(49,55,13,blue)+D(46,50,4,milk)+D(77,39,4,y),
 L('M31 75L23 90M66 75L76 91',ink,5)+D(28,24,15,scarlet)+D(72,24,15,scarlet)+D(50,54,35,milk)+L('M49 33V53L64 58',ink,4)+D(50,54,3,scarlet),
 B(16,18,67,71,y)+L('M29 44H65M29 56H60M29 68H48',brown)+B(38,9,23,20,pink),
 B(20,9,61,83,blue,7)+B(32,26,38,34,milk)+H(38,30,.27)+seq(5,k=>L('M12 '+(20+k*14)+'h13')),
 seq(3,k=>G(P('M0 14L7 0L14 14V70H0Z',mix[k])+B(0,68,14,8,milk),21+k*21,10+k%2*8,1,k*4-9)),
 P('M70 68Q42 44 51 88Q7 88 9 46Q14 5 56 9Q94 11 92 47Q93 74 70 68Z',tan)+seq(5,k=>D([22,35,53,71,78][k],[53,34,24,31,49][k],7,mix[k])),
 motif(3,2),B(9,23,82,55,blush)+L('M9 26L50 57L90 26')+H(34,36,.33),
 L('M50 8V81Q50 98 34 86',ink,4)+P('M4 55Q42 -26 96 55Q79 47 66 56Q50 46 34 56Q18 46 4 55Z',blue)+D(50,27,6,milk),
 B(17,23,66,47,mint,14)+B(14,59,72,22,mint,8)+B(5,44,18,34,leaf,7)+B(77,44,18,34,leaf,7)+B(29,40,22,19,y,4),
 L('M50 33V86',ink,5)+B(27,81,46,9,tan)+D(50,51,12,y)+P('M31 14H69L85 53H15Z',scarlet),
 L('M33 40Q32 -12 66 38',brown,5)+P('M17 33H82L86 88H14Z',milk)+G(blossom(pink),30,42,.4),
 P('M32 13Q50 27 68 13L94 52L80 62L71 52V86H29V52L20 62L6 52Z',grape)+H(34,32,.32),
 seq(2,k=>G(P('M28 7H55V54Q63 77 36 79H5Q-3 51 28 51Z',k?blue:pink)+B(25,5,33,12,milk),5+38*k,8,1)),
 D(48,57,33,pink)+L('M20 41L58 85M21 67L64 27M32 84L78 43M37 37L23 7M58 35L70 6'),
 G(motif(0,2),14,3,.69)+P('M21 55H78L70 90H30Z',ginger)+F(50,72,.8),
 D(75,51,19,milk)+D(75,51,11,mint)+P('M29 61L5 37L9 33L31 44V32H74V81H26Z',blue)+G(blossom(),36,45,.31),
 B(25,38,50,52,y,8)+P('M49 38Q28 31 51 5Q79 35 49 38Z',ginger)+F(50,59,.94),
 B(13,10,74,79,tan)+B(20,17,60,65,blue)+D(62,36,13,y)+L('M50 12V85M17 51H85',milk,6),
 B(24,5,52,90,grape,13)+B(30,14,40,31,milk)+H(40,18,.2)+keys(36,55),
 L('M32 30L76 5')+B(8,29,84,53,y,7)+D(35,56,18,blue)+L('M59 47H79M59 56H79M59 65H79'),
 motif(0,4)+H(39,24,.23),
 E(51,66,39,22,y)+D(36,39,22,y)+D(29,35,3,ink)+P('M19 42L3 48L19 54Z',ginger)+L('M51 61Q60 69 72 59')
 ][j]
 }else{
 const eyes=[L('M27 49Q35 34 41 49M59 49Q67 34 73 49'),D(34,46,4,ink)+L('M73 39L60 47L73 52'),L('M26 39L40 45L26 50M74 39L60 45L74 50')+L('M29 55V70M71 55V70',blue,7),L('M26 43Q34 55 42 43M58 43Q66 55 74 43'),D(35,44,3,ink)+D(65,44,3,ink),E(33,43,6,9,ink)+E(67,43,6,9,ink),L('M25 35L43 47M75 35L57 47',ink,4),B(20,36,27,18,ink,6)+B(53,36,27,18,ink,6)+L('M42 41H57'),H(20,32,.29)+H(52,32,.29),D(34,46,2,ink)+D(66,46,2,ink),L('M26 36L43 45L26 49M74 36L57 45L74 49'),L('M25 42L39 37M61 37L75 42')+D(34,48,4,ink)+D(66,48,4,ink)]
 const mouth=[L('M36 57Q50 78 64 57'),L('M43 58Q52 67 61 56'),L('M42 65Q50 55 58 65'),E(52,61,5,4,ink),L('M46 60H54'),E(50,64,6,9,ink),L('M38 64Q52 50 62 64'),L('M46 64L63 57'),P('M39 58H61Q50 80 39 58Z',pink),L('M42 60H58'),P('M32 55H68Q50 91 32 55Z',scarlet),L('M41 63Q50 52 59 63')]
 let mask=D(50,50,40,j>=12?milk:c)+E(26,58,7,4,pink)+E(74,58,7,4,pink)+eyes[q]+mouth[q]
 content=j>=12?petal(c)+G(mask,16,16,.68):mask
 }
 const result=svg(114,114,`<defs><filter id="pencil" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.092" numOctaves="2" seed="${j+3}" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="3" xChannelSelector="R" yChannelSelector="G" result="ink"/><feMorphology in="ink" operator="dilate" radius="4" result="pad"/><feFlood flood-color="#fffcf6"/><feComposite in2="pad" operator="in"/><feMerge><feMergeNode/><feMergeNode in="ink"/></feMerge></filter></defs><g transform="translate(7 7)" filter="url(#pencil)" stroke="${ink}" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round">${content}</g>`)
 drawCache.set(id,result);return result
}
function packSwitch(i){if(i===clothSeries)clothGroup=0;seriesNo=i;filter='';panel('art',true);$('panel').scrollTop=0}
function packButtons(){return '<div class="packs">'+[themeFor(book.skin).set,13,14,15,16].map((n,i)=>btn('',i?['动物','甜点','日常','心情'][i-1]:'本册','packSwitch('+n+')',i?series[n]:'本册主题',seriesNo===n?'on':'')).join('')+'</div>'}
