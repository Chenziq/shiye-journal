const cafeSeries=series.length
const cafeStart=names.length
const cafeInk='#65503d', cafeRed='#ad533a', cafeBlue='#4e7180', cafeYellow='#e8b54c'
const cafeIvory='#fdf6e3'
const cafeText=(x,y,copy,size=12,color=cafeInk)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="Georgia,serif" font-size="${size}">${copy}</text>`
const cafeDish='<ellipse cx="62" cy="68" rx="48" ry="17" fill="#e6e7d9" stroke="#68554b" stroke-width="2"/>'
const cafeLines=(x,y,w,n)=>seq(n,i=>`<path d="M${x} ${y+i*9}h${w}" stroke="#9a795d" stroke-width="1" opacity=".38"/>`)
const cafeDesigns=[
 ['杯沿速写',126,94,cafeDish+'<path d="M90 36Q123 23 113 53Q105 64 88 58" fill="none" stroke="#9e5a3b" stroke-width="6"/><path d="M34 37H97L89 62Q67 83 45 64Z" fill="#aa674e" stroke="#694b36" stroke-width="2"/><ellipse cx="65" cy="37" rx="31" ry="18" fill="#a0754c" stroke="#694b36" stroke-width="2"/><path d="M65 52Q40 33 54 29Q64 27 65 39Q68 25 78 30Q90 35 65 52Z" fill="#f9e6b9"/><path d="M19 55l6 8m75 13l-4 -6" fill="none" stroke="#758484" stroke-width="2"/>'],
 ['柠檬蛋糕',126,94,cafeDish+'<path d="M27 55L84 19L107 55V66L33 80Z" fill="#e2ad55" stroke="#986642" stroke-width="2"/><path d="M28 55L84 19L109 49L33 63Z" fill="#fff1a8"/><path d="M34 67L107 55L107 59L34 72Z" fill="#f4e4be"/><ellipse cx="75" cy="37" rx="13" ry="6" fill="#efa74a" stroke="#9f713e" transform="rotate(-10 75 37)"/><path d="M64 37h20M72 31l6 12" stroke="#fce4a0"/><path d="M51 41Q45 26 63 29Q64 38 51 41Z" fill="#87905a"/>'],
 ['方糖包',126,94,'<path d="M17 24L113 13L119 72L26 81Z" fill="#f6e3bc" stroke="#b38e64" stroke-width="2"/><path d="M22 30L110 20M26 75L116 65" stroke="#b0503c" stroke-dasharray="2 3"/>'+cafeText(69,50,'SUGAR',18,cafeRed)+cafeText(69,62,'coffee service',8)],
 ['杯口印章',110,96,'<g fill="none" stroke="#a5694a"><ellipse cx="54" cy="48" rx="40" ry="39" stroke-width="3" stroke-dasharray="72 5 28 3"/><ellipse cx="54" cy="48" rx="34" ry="33" stroke-width="1.3" stroke-dasharray="5 2"/></g>'+cafeText(53,46,'café',21,cafeRed)+cafeText(53,61,'TODAY',10,cafeRed)],
 ['黄底日期签',176,72,'<path d="M7 4L169 7L173 65L5 68Z" fill="#e9bd5e" stroke="#baa065"/><path d="M15 13H160V59H15Z" fill="none" stroke="#a7613d" stroke-dasharray="3 2"/>'+cafeText(86,28,'DATE     /     No.',13,cafeRed),true],
 ['小店收据',132,158,'<path d="M8 6H124L120 148L111 153L103 148L96 152L89 147L81 153L74 148L64 153L55 149L46 153L37 148L29 153L20 147L11 153Z" fill="#f8ebcf" stroke="#b69572"/>'+cafeText(66,24,'COFFEE BAR',13,cafeRed)+cafeText(66,42,'TAKE A SEAT',9)+cafeLines(20,54,92,7)+cafeText(66,136,'THANK YOU',10,cafeRed),true],
 ['蓝边便条',178,91,'<path d="M7 5H171V84H8Z" fill="#ebeff0" stroke="#8ba5ad"/><path d="M15 13H162V76H15Z" fill="none" stroke="#608493" stroke-dasharray="3 2"/>'+cafeLines(27,39,120,4),true],
 ['手写对话框',174,104,'<path d="M12 19Q43 0 89 9Q144 4 162 25Q173 46 155 71Q131 92 87 86L62 99L65 84Q28 87 13 65Q1 44 12 19Z" fill="#fff4d4" stroke="#6d5241" stroke-width="2.5"/><path d="M28 64Q86 69 137 58" fill="none" stroke="#c5925c" stroke-dasharray="3 3"/>',true],
 ['封缄星星',106,100,'<path d="M53 6L66 31L96 35L76 55L83 88L55 73L25 91L30 58L9 36L40 31Z" fill="#f0c34d" stroke="#9a6a42" stroke-width="2"/><path d="M29 38L46 37L53 20M62 65L76 72" fill="none" stroke="#fff4bc" stroke-width="3"/>'],
 ['手绘方框',172,108,'<path d="M12 13Q71 8 155 13L158 93Q99 101 14 94Z" fill="none" stroke="#b4513c" stroke-width="3"/><path d="M25 19H149M20 31V80M32 88L140 85" fill="none" stroke="#b4513c" stroke-width="1.2" stroke-dasharray="7 2 4 4"/>',true],
 ['编号印章',145,63,'<path d="M7 8H137L139 51L6 55Z" fill="#f5e0b2" stroke="#906346" stroke-width="1.5"/><path d="M17 14l26 -1v34l-26 1zm29 0h26v33H46zm29 0h26v33H75zm29 0h26v33h-26z" stroke="#966a49" fill="none"/>'+[0,4,2,6].map((digit,i)=>cafeText(30+i*29,39,digit,20,cafeRed)).join('')],
 ['边角格纹',173,63,'<defs><pattern id="cafegrid" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#f1d995"/><path d="M8 0v18M0 8h18" stroke="#bc8e47" stroke-opacity=".5" stroke-width="6"/></pattern></defs><path d="M7 8L49 6L57 9L164 5L158 19L164 25L157 40L163 52L29 58L5 54L11 38L6 24L11 12Z" fill="url(#cafegrid)" opacity=".92"/>']
]
series.push('咖啡随记')
for(const [name,width,height,body,writable] of cafeDesigns){
  names.push('咖啡随记 '+name)
  clothStickers.push({name,width,height,writable:!!writable,cafe:true,src:svg(width,height,body)})
}

function cafeTemplate() {
  const sticker=(i,x,y,w,r=0,caption)=>clothElement(cafeStart-clothStart+i,x,y,w,r,caption)
  return page('咖啡馆随记',[
    sticker(10,97,61,115,-9),txt('咖啡馆随记',250,69,31,244,-3,{font:9,color:cafeRed}),
    sticker(11,224,190,337,4),photo(140,194,172,146,-6),sticker(5,266,282,123,-8),photo(320,299,156,127,7),
    sticker(0,305,155,97,10),sticker(7,124,325,160,-7,'坐在窗边'),
    sticker(6,252,460,319,-2),txt('今天点了一杯＿＿＿＿\n顺手写下窗外的小事。\n\n想再来这里的时候：＿＿＿＿',249,458,17,257,-2,{font:9,color:cafeInk,line:1.56}),
    sticker(3,340,529,76,14),sticker(8,95,510,57,-14)
  ],9)
}

function cafeTemplateCard() {
  return '<button title="咖啡馆随记" onclick="addPage(14)">'+
    '<span class="clothLayoutThumb pattern1" style="--sample:url('+clothPapers[3]+')"><i></i><i></i><i></i></span>'+
    '<span><strong>咖啡馆随记</strong><small>双照片 · 票据与手写便签</small></span></button>'
}
