export function initProducts(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
 for(const tile of document.querySelectorAll('.product-tile')){const img=tile.querySelector('img');tile.addEventListener('pointermove',e=>{const r=tile.getBoundingClientRect();img.style.transform='scale(1.055) translate('+((e.clientX-r.left)/r.width-.5)*7+'px,'+((e.clientY-r.top)/r.height-.5)*7+'px)';});tile.addEventListener('pointerleave',()=>{img.style.transform='';});}
}
