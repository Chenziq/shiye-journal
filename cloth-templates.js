const clothLayouts = [
  {name:'散步拾页',description:'一张照片 · 路线便签',paper:7},
  {name:'双片相册',description:'两张照片 · 手写图注',paper:8},
  {name:'午后茶单',description:'照片 · 点心清单',paper:9},
  {name:'一封近况',description:'信笺 · 长段手写文字',paper:10},
  {name:'一周采集',description:'七格 · 一句小记录',paper:11}
]

function makeClothLayout(index) {
  const layout = clothLayouts[index]
  const S = clothElement
  const T = (copy,x,y,size,width,rotation=0,style={})=>
    txt(copy,x,y,size,width,rotation,{font:0,color:'#584f50',...style})
  const heading = T(layout.name,225,67,37,338,0,{font:7,align:'center',color:'#64594d'})
  const note = (copy,x,y,width=265)=>T(copy,x,y,19,width,0,{line:1.63})
  let items = []
  if(index===0) items = [
    S(27,210,245,323,-7),photo(213,242,245,189,3),S(30,199,152,172,2),
    S(39,332,320,94,-12),S(arrowStart,320,354,112,68),
    S(18,235,408,162,3,'散步路线'),note('从家门口出发。\n路上想留住的是……',220,478),
    S(4,342,516,79,0),S(35,202,549,169,-2)
  ]
  if(index===1) items = [
    S(25,167,204,248,-7),S(28,281,384,236,7),
    photo(156,194,170,134,-7),photo(294,370,176,140,8),
    S(13,133,128,88,-7),S(31,322,437,99,5),
    S(arrowStart+1,321,235,108,-14),note('第一张照片',309,167,116),
    S(arrowStart+4,102,349,77,88),note('第二张照片',139,462,121),
    S(37,329,489,80,-12),S(20,224,539,156,2,'两张就够')
  ]
  if(index===2) items = [
    S(26,245,321,258,8),photo(228,201,237,163,-3),S(15,214,124,114,-4),
    S(2,335,262,89,9),S(arrowStart+6,276,287,95,32),
    S(21,221,317,161,-2,'今日尝了什么'),note('茶饮      __________\n\n点心      __________\n\n想再吃     __________',230,421,225),
    S(38,121,505,77,-14),S(32,240,550,178,0)
  ]
  if(index===3) items = [
    S(29,232,305,356,-4),S(24,211,322,333,3),S(35,224,197,174,-3),
    S(22,220,158,158,0,'写给：________'),note('最近我常想起……\n\n这几天最喜欢的一刻是……\n\n下次见面，想和你说说……',231,304,263),
    S(arrowStart+7,338,416,101,178),S(37,116,457,84,-8),
    T('落款：________',268,505,18,168,0,{font:7}),S(30,221,552,162,0)
  ]
  if(index===4) {
    items = Array.from({length:7},(_,number)=>{
      const x=132+181*(number%2),y=154+110*Math.floor(number/2)
      return [S(24+(number%6),x,y+10,155,number%2?3:-3),
        T('周'+['一','二','三','四','五','六','日'][number],x,y-12,18,122,0,{font:7}),
        T('留一句话',x,y+18,15,122,0,{color:'#797269'})]
    }).flat()
    items.push(S(39,329,522,91,9),S(arrowStart+2,282,518,81,-18))
  }
  return page(layout.name,[...items,heading],layout.paper)
}

function clothTemplatePanel() {
  const cards = clothLayouts.map((layout,index)=>{
    const preview=clothPapers[layout.paper-clothPaperStart]
    return '<button title="'+layout.name+'" onclick="addPage('+(9+index)+')">'+
      '<span class="clothLayoutThumb pattern'+index+'" style="--sample:url('+preview+')"><i></i><i></i><i></i></span>'+
      '<span><strong>'+layout.name+'</strong><small>'+layout.description+'</small></span></button>'
  }).join('')
  return '<h3>布纹手作</h3><div class="clothLayoutCards">'+cards+cafeTemplateCard()+'</div>'
}
