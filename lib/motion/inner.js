/* Small behaviour for the information pages: the menu and a header that steps aside while reading. */
export function start(){
  const $=i=>document.getElementById(i),root=document.documentElement,menu=$('menu'),hd=$('hd');
  $('mb').onclick=()=>{menu.showModal();root.classList.add('lk')};
  const shut=()=>{menu.close()};
  menu.addEventListener('close',()=>root.classList.remove('lk'));
  menu.querySelector('.x').onclick=shut;
  menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
  let ly=0;const bar=()=>{const y=scrollY;hd.classList.toggle('on',y>innerHeight*.55);if(Math.abs(y-ly)>6){hd.classList.toggle('up',y>ly&&y>innerHeight*.3);ly=y}};
  addEventListener('scroll',bar,{passive:true});bar();
  root.classList.add('ready');
}
