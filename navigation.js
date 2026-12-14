const lang=document.querySelector('#lang')
const target=lang.getAttribute('href')
function sync(){lang.setAttribute('href',target+location.hash)}
sync()
addEventListener('hashchange',sync)
const menu=document.querySelector('#menu')
if(menu){
 const toggle=open=>{menu.setAttribute('aria-expanded',open);document.querySelector('nav').classList.toggle('open',open)}
 menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
 document.querySelector('#nav').onclick=()=>toggle(false)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
}
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()




