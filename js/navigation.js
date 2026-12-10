export function initNavigation(){
 const header=document.querySelector('.header'),button=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav'),links=[...nav.querySelectorAll('a')],progress=document.querySelector('.progress span');
 function close(){nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Abrir menu');}
 button.addEventListener('click',()=>{if(nav.classList.contains('open'))close();else{nav.classList.add('open');button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Fechar menu');}});
 links.forEach(a=>a.addEventListener('click',close));addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 function update(){header.classList.toggle('scrolled',scrollY>30);progress.style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%';let active=links[0];for(const a of links){const section=document.querySelector(a.hash);if(section&&section.getBoundingClientRect().top<=innerHeight*.35)active=a;}for(const a of links){a.classList.toggle('active',a===active);if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});update();
}
