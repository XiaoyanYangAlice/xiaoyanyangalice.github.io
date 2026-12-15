const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const rows=all('.timeline article'),list=$('.timeline'),pins=all('[data-place]'),tabs=all('[data-tab]'),lang=$('#lang'),other=lang.getAttribute('href'),zh=document.documentElement.lang==='zh-CN'
let visible=rows,current
function select(row,scroll=true){
 current=row
 const {city,region}=row.dataset
 rows.forEach(el=>{
  const active=el===row
  el.classList.toggle('active',active)
  el.querySelector('button').setAttribute('aria-pressed',active)
 })
 tabs.forEach(el=>el.setAttribute('aria-pressed',el.dataset.tab===region))

 $('.scene svg').style.display=region==='2'?'none':'block'
 $('#online').hidden=region!=='2'
 if(region!=='2')$('image').setAttribute('href','land'+region+'.svg')
 pins.forEach(el=>{
  el.style.display=el.dataset.region===region&&visible.some(r=>r.dataset.city===el.dataset.place)?'':'none'
  el.classList.toggle('chosen',el.dataset.place===city)
 })
 all('#online button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===row.id))
 $('.controls strong').textContent=row.querySelector('small').textContent
 $('#prev').disabled=visible.at(-1)===row
 $('#next').disabled=visible[0]===row
 if(scroll)list.scrollTop=Math.max(0,row.offsetTop-92)
 lang.href=other+'#selected-'+row.id
 if(location.hash!=='#selected-'+row.id)history.replaceState(null,'','#selected-'+row.id)
}
function filter(initial){
 const year=$('#year').value,kind=$('#kind').value
 visible=rows.filter(r=>!(r.hidden=!!((year&&r.dataset.year!==year)||(kind&&r.dataset.type!==kind))))
 $('output').textContent=visible.length+(zh?' 场活动':' events')
 tabs.forEach(el=>el.disabled=!visible.some(r=>r.dataset.region===el.dataset.tab))
 $('#online div').replaceChildren(...visible.filter(r=>r.dataset.city==='web').map(row=>{
  const b=document.createElement('button')
  b.textContent=row.querySelector('strong').textContent
  b.dataset.id=row.id
  b.onclick=()=>select(row)
  return b
 }))
 if(!visible.length){$('output').textContent=zh?'没有符合条件的活动，请调整筛选':'No matches. Try another filter.';$('.atlas').hidden=true;list.hidden=true;lang.href=other;history.replaceState(null,'',location.pathname);return}
 $('.atlas').hidden=list.hidden=false
 select(visible.find(r=>r.id===initial)||visible.find(r=>r.dataset.region==='0')||visible[0])
}
rows.forEach(r=>r.querySelector('button').onclick=()=>select(r))
tabs.forEach(b=>b.onclick=()=>select(visible.find(r=>r.dataset.region===b.dataset.tab)))
pins.forEach(pin=>{
 pin.onclick=()=>{
  const group=visible.filter(r=>r.dataset.city===pin.dataset.place)
  select(group[(group.indexOf(current)+1)%group.length])
 }
 pin.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pin.onclick()}}
})
$('#clear').onclick=()=>{$('#year').value=$('#kind').value='';filter()}
$('#prev').onclick=()=>select(visible[visible.indexOf(current)+1])
$('#next').onclick=()=>select(visible[visible.indexOf(current)-1])
$('#year').onchange=$('#kind').onchange=()=>filter()
filter(location.hash.replace('#selected-',''))

