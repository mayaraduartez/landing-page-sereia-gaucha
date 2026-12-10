export function initOcean(){
 const canvas=document.querySelector('#ocean'),ctx=canvas.getContext('2d');
 if(!ctx||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let w=0,h=0,dpr=1,particles=[],progress=0,mouseX=.5,mouseY=.5,frame=0,phase=0;
 function resize(){const mobile=matchMedia('(max-width:900px)').matches;const nextW=document.documentElement.clientWidth;const nextH=mobile?Math.max(document.documentElement.clientHeight,innerHeight):innerHeight;if(mobile&&w===nextW&&h&&Math.abs(h-nextH)<160)return;w=nextW;h=nextH;dpr=Math.min(devicePixelRatio||1,mobile?1:1.5);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:mobile?34:58},()=>({x:Math.random()*w,y:Math.random()*h,r:mobile?1.5+Math.random()*5:.6+Math.random()*2,s:.15+Math.random()*.4,a:.15+Math.random()*.45,p:Math.random()*Math.PI*2}));}
 function draw(t){phase=t*.00035;ctx.clearRect(0,0,w,h);const depth=Math.sin(progress*Math.PI);const mobile=w<=900;const alpha=mobile ? .65+depth*.25:.25+depth*.5;
 // Caustics and floating particles react to the current depth.
 ctx.lineWidth=.8;for(let j=0;j<(mobile?4:5);j++){ctx.beginPath();for(let x=0;x<=w+20;x+=20){let y=h*(.08+j*.044)+Math.sin(x*.012+phase+j*.8+progress*9)*14+Math.sin(x*.006-phase*1.4)*11; if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.strokeStyle='rgba(185,247,229,'+((mobile ? .17:.055)*(1-depth*.5))+')';ctx.stroke();}
 for(const p of particles){p.y-=p.s*(1+depth);if(p.y<-8){p.y=h+8;p.x=Math.random()*w;}let x=p.x+Math.sin(phase*2+p.p)*12+(mouseX-.5)*15,y=p.y+(mouseY-.5)*9;ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(210,250,232,'+(p.a*alpha)+')';if(mobile&&p.r>3){ctx.lineWidth=.8;ctx.strokeStyle='rgba(225,255,242,'+(p.a*.65)+')';ctx.stroke();ctx.beginPath();ctx.arc(x-p.r*.28,y-p.r*.32,Math.max(.6,p.r*.2),0,Math.PI*2);ctx.fillStyle='rgba(225,255,242,'+(p.a*.55)+')';ctx.fill();}else{ctx.fill();if(p.r>2){ctx.strokeStyle='rgba(225,255,242,.16)';ctx.stroke();}}}
 frame=requestAnimationFrame(draw);}
 function scroll(){progress=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));}
 addEventListener('resize',resize,{passive:true});addEventListener('scroll',scroll,{passive:true});addEventListener('pointermove',e=>{mouseX=e.clientX/w;mouseY=e.clientY/h;},{passive:true});document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(frame);if(!document.hidden)frame=requestAnimationFrame(draw);});resize();scroll();frame=requestAnimationFrame(draw);
}
