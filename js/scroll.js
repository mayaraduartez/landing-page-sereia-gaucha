export function initScroll(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 if(window.gsap&&window.ScrollTrigger){const gsap=window.gsap;gsap.registerPlugin(window.ScrollTrigger);
 const media=gsap.matchMedia();
 window.ScrollTrigger.config({ignoreMobileResize:true});
 media.add('(min-width:901px)',()=>{
 // The hero descends gradually as the visitor scrolls.
 gsap.to('.hero-copy',{y:-95,opacity:.25,scale:.98,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 gsap.to('.hero-art',{y:85,rotation:7,scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 gsap.to('.hero-water',{yPercent:-22,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 });
 media.add('(max-width:900px)',()=>{
 gsap.to('.hero-art img',{y:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 });
 document.querySelectorAll('.reveal').forEach(el=>gsap.fromTo(el,{y:38,opacity:.25},{y:0,opacity:1,ease:'power1.out',scrollTrigger:{trigger:el,start:'top 97%',end:'top 66%',scrub:.6}}));
 document.querySelectorAll('[data-parallax]:not(.hero-art)').forEach(el=>gsap.fromTo(el,{y:-Number(el.dataset.parallax)/2},{y:Number(el.dataset.parallax)/2,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}}));
 media.add('(min-width:901px)',()=>{gsap.to('.ocean-rays',{rotation:12,opacity:.2,ease:'none',scrollTrigger:{trigger:'main',start:'top top',end:'bottom bottom',scrub:1}});});
 }else{
 // Native fallback retains scroll-driven movement without external dependencies.
 const nodes=[...document.querySelectorAll('[data-parallax]:not(.hero-art)')];let pending=false;const update=()=>{for(const el of nodes){const box=el.getBoundingClientRect(),p=(innerHeight-box.top)/(innerHeight+box.height);el.style.translate='0 '+((Math.max(0,Math.min(1,p))-.5)*Number(el.dataset.parallax))+'px';}pending=false;};addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});update();
 }
}
