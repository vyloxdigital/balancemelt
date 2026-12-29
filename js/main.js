'use strict';
document.documentElement.classList.remove('no-js');
const menu = document.querySelector('.menu');
const links = document.getElementById('links');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  links.classList.toggle('open',open);
}
menu.addEventListener('click', () => {
  const open = !links.classList.contains('open');
  setMenu(open);
  if (open) links.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout',event=>{
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
function selectBundle() {
  const pack = document.querySelector('input[name="bundle"]:checked');
  const photo = document.getElementById('product');
  document.getElementById('cost').textContent = '$' + pack.dataset.cost;
  document.getElementById('duration').textContent = pack.dataset.days + '-day supply';
  photo.parentElement.dataset.pack = pack.value;
  photo.src = pack.dataset.photo;
  photo.alt = pack.value + ' BalanceMelt 30 mL dropper bottles with gold caps';
}
document.querySelector('fieldset').addEventListener('change',selectBundle);
window.addEventListener('pageshow',selectBundle);
selectBundle();
const anchors = Array.from(links.querySelectorAll('a'));
const sections = anchors.map(link => document.querySelector(link.hash));
let pending = false;
function navState() {
  let active = 0;
  sections.forEach((section,i) => {
    if(section.getBoundingClientRect().top <= 145) active=i;
  });
  anchors.forEach((link,i) => {
    if (active===i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  pending = false;
}
window.addEventListener('scroll',()=>{
  if(!pending){pending=true;requestAnimationFrame(navState);}
},{passive:true});
navState();
