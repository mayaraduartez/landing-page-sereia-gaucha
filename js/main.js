import {initOcean} from './ocean.js';
import {initScroll} from './scroll.js';
import {initNavigation} from './navigation.js';
import {initProducts} from './products.js';
document.querySelector('#year').textContent=new Date().getFullYear();
initNavigation();initOcean();initScroll();initProducts();
