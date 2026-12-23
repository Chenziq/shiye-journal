// Fold in paper coordinates. The central arc is a half-cylinder tangent to both flat parts.
function sheetBitmap(index){
 const stage=new K.Stage({container:document.createElement('div'),width:450,height:600}),l=new K.Layer()
 stage.add(l)
 drawPage(l,book.pages[index]||page(),false,index)
 const imgs=l.find('Image').map(n=>n.image()).filter(im=>im&&!im.complete)
 return {l,stage,imgs,shot:()=>stage.toCanvas({pixelRatio:1.5})}
}
function makeTurn(n){
 const one=single,d=n>at?1:-1,root=$('book'),w=450,h=600,initial=at,base=n-n%2
 const source=one?at%2:d===1?1:0
 const front=sides[source].stage.toCanvas({pixelRatio:1.5})
 const next=sheetBitmap(one?n:base+source),back=sheetBitmap(one?-1:base+1-source)
 let underneath=next.shot(),rear=back.shot(),disposed=false,progress=0
 const canvas=document.createElement('canvas')
 const factor=Math.min(2,Math.max(1,scale*devicePixelRatio))
 canvas.width=Math.round((one?492:970)*factor);canvas.height=Math.round(650*factor)
 canvas.className='pageFX';root.append(canvas);document.body.classList.add('turning')
 const c=canvas.getContext('2d')
 // Reflect the viewing coordinate system for backward turns, never mirror printed text.
 function paint(p){
 if(disposed)return
 progress=p
 const lift=Math.sin(Math.PI*p),theta=(one?.11:.175)*lift,cos=Math.cos(theta),sin=Math.sin(theta)
 const fold=w*(1-p)-.6*p,rad=43*lift,a=fold-Math.PI*rad/2,b=fold+Math.PI*rad/2,edge=a+rad
 c.setTransform(factor,0,0,factor,0,0);c.clearRect(0,0,970,650);c.save()
 c.translate(one?(d>0?21:471):485,324);c.scale(d,1)
 if(one){c.beginPath();c.roundRect(0,-300,450,600,7);c.clip()}
 const shift=one?0:6
 function flat(image,x,rev){c.save();c.translate(x,0);if(rev){c.translate(w,0);c.scale(-1,1)}c.drawImage(image,0,-300,450,600);c.restore()}
 c.save();c.beginPath();c.roundRect(shift,-300,w,h,6);c.clip();flat(underneath,shift,d<0);c.restore()
 c.translate(shift*(1-2*p),0);c.rotate(theta)
 function shadow(x,width,alpha,sign){
 const g=c.createLinearGradient(x,0,x+sign*width,0)
 g.addColorStop(0,'rgba(35,18,30,'+alpha+')');g.addColorStop(1,'rgba(35,18,30,0)')
 c.fillStyle=g;c.fillRect(x,-300,sign*width,h)
 }
 shadow(edge,6+60*lift,.34*lift,1)
 function strip(from,to,x,slope,backside,shade){
 c.save();const end=x+(to-from)*slope
 c.beginPath();c.rect(Math.min(x,end)-.32,-410,Math.abs(end-x)+.66,820);c.clip()
 c.translate(x,0);c.scale(slope,1);c.translate(-from,0);c.rotate(-theta)
 c.beginPath();c.roundRect(0,-300,w,h,6);c.clip()
 flat(backside?rear:front,0,backside?d>0:d<0)
 if(shade){c.fillStyle=shade>0?'rgba(57,27,25,'+shade+')':'rgba(255,255,250,'+(-shade)+')';c.fillRect(0,-300,w,h)}
 c.restore()
 }
 strip(-100,a,-100,1,false,0)
 if(lift>.001){
 const steps=26
 for(let i=0;i<steps;i++){
 let t=i*Math.PI/steps,u=(i+1)*Math.PI/steps
 let slope=(Math.sin(u)-Math.sin(t))/(u-t)
 strip(a+t*rad,a+u*rad,a+rad*Math.sin(t),slope,i>=steps/2,(.2*Math.sin(t*2)-.04)*lift)
 }
 }
 c.save();c.translate(2*fold,0);c.rotate(-theta)
 let left=-450
 c.beginPath();c.rect(-530,-302,530+Math.min(0,edge-2*fold),604);c.clip()
 shadow(left,9+44*lift,.36*lift,-1)
 c.restore()
 strip(b,620,2*fold-b,-1,true,.09*lift)
 c.restore()
 }
 Promise.allSettled([...next.imgs,...back.imgs].map(i=>i.decode())).then(()=>{if(!disposed){underneath=next.shot();rear=back.shot();paint(progress)}})
 function end(commit){
 if(disposed)return
 disposed=true;next.stage.destroy();back.stage.destroy();canvas.remove();document.body.classList.remove('turning')
 busy=false;at=commit?n:initial;update()
 }
 function settle(commit=true){
 let start=progress,target=+commit,ms=Math.max(160,(one?510:690)*Math.abs(target-start)**.74)
 return new Promise(resolve=>{let t0;function tick(t){t0??=t;let f=Math.min(1,(t-t0)/ms)
 paint(start+(target-start)*(.5-.5*Math.cos(Math.PI*f)))
 if(f<1)requestAnimationFrame(tick);else{end(commit);resolve()}}
 requestAnimationFrame(tick)})
 }
 paint(0);return {paint,settle}
}
function beginFlip(n){
 stopInk();closePanel();deselect();closed=false;zoom=1;dx=dy=0;fit();busy=true
 try{return makeTurn(n)}catch(err){document.querySelector('.pageFX')?.remove();document.body.classList.remove('turning');busy=false;at=n;update();return null}
}
async function go(n){
 if(busy||n<0||n>=book.pages.length)return
 if(closed||reduce.matches||(single?at===n:Math.floor(n/2)===Math.floor(at/2))){
 stopInk();closePanel();deselect();closed=false;zoom=1;dx=dy=0;at=n;update();return
 }
 await beginFlip(n)?.settle()
}
function wireCorner(btn,d){
 let start=null,flip=null,p=0
 btn.onpointerdown=e=>{if(busy||ink||single||e.button!==0)return
 e.stopPropagation();btn.setPointerCapture(e.pointerId);start=e.clientX;p=0}
 btn.onpointermove=e=>{if(start==null||reduce.matches)return
 let delta=(start-e.clientX)*d
 if(!flip&&delta>6){
 let n=at-at%2+d*2;if(n<0||n>=book.pages.length)return
 flip=beginFlip(n)
 }
 if(flip){p=Math.max(0,Math.min(1,delta/(835*scale)));flip.paint(p)}
 }
 function finish(cancel){if(start==null)return;start=null
 if(flip)flip.settle(!cancel&&p>.22);else if(!cancel)turn(d)
 flip=null}
 btn.onpointerup=()=>finish(false);btn.onpointercancel=btn.onlostpointercapture=()=>finish(true)
 btn.onclick=e=>{if(!e.detail)turn(d)}
}
