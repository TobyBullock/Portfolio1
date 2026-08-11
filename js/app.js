const toggle=document.getElementById('workToggle');
const menu=document.getElementById('workMenu');
if(toggle&&menu){
  toggle.addEventListener('click',e=>{e.preventDefault();menu.classList.toggle('active')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.classList.remove('active')});
  document.addEventListener('click',e=>{if(!e.target.closest('#workToggle')&&!e.target.closest('#workMenu'))menu.classList.remove('active')});
}
