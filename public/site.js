const $=s=>document.querySelector(s)
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)')
const easeOut='cubic-bezier(.18,.76,.22,1)'
const activeMotion=new WeakMap()
function play(el,frames,duration=320,delay=0){
 if(!el||lowMotion.matches||!el.animate)return
 activeMotion.get(el)?.cancel()
 const animation=el.animate(frames,{duration,delay,easing:easeOut,fill:'backwards'})
 activeMotion.set(el,animation)
 return animation
}
function appear(el,offset=12,delay=0){
 play(el,[{opacity:0,translate:'0 '+offset+'px'},{opacity:1,translate:'0 0'}],330,delay)
}
function fadeClose(dialog){
 if(!dialog?.open||dialog.dataset.leaving)return
 if(lowMotion.matches||!dialog.animate){dialog.close();return}
 dialog.dataset.leaving='1'
 const exit=dialog.animate([{opacity:1,scale:1,translate:'0 0'},{opacity:0,scale:.982,translate:'0 10px'}],{duration:175,easing:'ease-in'})
 exit.onfinish=()=>{delete dialog.dataset.leaving;if(dialog.open)dialog.close()}
}
document.querySelectorAll('#panel,#guide').forEach(d=>{
 d.addEventListener('cancel',ev=>{ev.preventDefault();fadeClose(d)})
})
document.addEventListener('click',ev=>{
 const hit=ev.target.closest('button,a,summary')
 if(!hit||lowMotion.matches||hit.closest('.admin'))return
 play(hit,[{scale:1},{scale:.955,offset:.25},{scale:1}],255)
 if(hit.matches('.node,.chips button')){
  document.querySelectorAll('#capTitle,#capSummary,#capDetail').forEach((el,i)=>appear(el,10,i*35))
  if(hit.matches('.node'))play($('.core'),[{scale:1},{scale:1.075},{scale:1}],445)
 }
 if(hit.matches('[data-sector]'))document.querySelectorAll('[data-industry]:not([hidden])').forEach((el,i)=>appear(el,10,Math.min(i,8)*24))
 if(hit.matches('.zone'))appear(hit.querySelector('small'),7)
 if(hit.matches('[data-phase]'))play(hit.querySelector('span'),[{scale:.88},{scale:1.1,offset:.55},{scale:1}],380)
})
if($('#menu'))$('#menu').onclick=()=>$('nav').classList.toggle('show')
document.addEventListener('click',ev=>document.querySelectorAll('nav details').forEach(d=>{if(!d.contains(ev.target))d.open=false}))
document.onkeydown=ev=>{if(ev.key==='Escape'){$('nav')?.classList.remove('show');document.querySelectorAll('details').forEach(d=>d.open=false)}}
function bindContent(){
 document.querySelectorAll('[data-phase]').forEach(button=>button.onclick=()=>{
  const flow=button.closest('.process')
  flow.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(button===b)))
  flow.querySelectorAll('.phase').forEach(el=>el.hidden=el.id!==button.getAttribute('aria-controls'))
  flow.dataset.step=button.dataset.phase
 })

if($('#search'))$('#search').oninput=ev=>{
 let n=0
 document.querySelectorAll('.card').forEach(c=>{c.hidden=!c.textContent.toLowerCase().includes(ev.target.value.toLowerCase());if(!c.hidden)n++})
 $('#empty').hidden=!!n
}
}
const editor=$('#editor')
if(editor){
 const body=$('textarea[name=body]'),key=location.pathname+$('.panel aside p').textContent+editor.elements.version.value
 if(sessionStorage[key]&&confirm('Recover unsaved changes from this tab?'))for(let [k,v] of Object.entries(JSON.parse(sessionStorage[key])))editor.elements[k].value=v
 editor.oninput=()=>{sessionStorage[key]=JSON.stringify(Object.fromEntries([...new FormData(editor)].filter(([k,v])=>typeof v==='string'&&!['rights','version','kind'].includes(k))));$('#saved').textContent='Draft backed up in this tab'}
 document.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{body.setRangeText(b.dataset.mark,body.selectionStart,body.selectionEnd,'end');body.focus();editor.oninput()})
 editor.onsubmit=ev=>{if(ev.submitter.value!=='Preview')sessionStorage.removeItem(key)}
}
function initView(){
bindContent()
if($('#viewer')){
 const viewer=$('#viewer')
 const observer=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 observer.disconnect()
 import('/aircraft.js').then(m=>{if(viewer.isConnected)m.mount(viewer)}).catch(()=>{})
 },{rootMargin:'300px'})
 observer.observe(viewer)
 document.querySelectorAll('.zone').forEach((z,i)=>z.addEventListener('click',()=>{
 document.querySelectorAll('.zone').forEach(x=>x.setAttribute('aria-pressed',String(x===z)))
 $('#viewer img').src=['/vr-cockpit-render.jpg','/jet.webp','/aviation-banner.jpg'][i]
 }))
}
const filters=document.querySelectorAll('[data-sector]')
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
 document.querySelectorAll('[data-industry]').forEach(el=>el.hidden=b.dataset.sector!=='All'&&b.dataset.sector!==el.dataset.industry)
})
}
initView()
if($('.tour')){
 const stage=$('.stage'), rooms=[...document.querySelectorAll('.exhibit')],steps=[...document.querySelectorAll('.steps button')], max=rooms.length-1
 const panel=$('#panel'),inside=$('#inside'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let current=-1,position=0,aim=0,frame=0,px=0,py=0,x=0,y=0
 const unit=()=>Math.max(1,(document.documentElement.scrollHeight-innerHeight)/max)
 function render(){
  frame=0
  const ease=reduced.matches?1:.145
  position+=(aim-position)*ease;x+=(px-x)*ease;y+=(py-y)*ease
  if(Math.abs(aim-position)<.001)position=aim
  const index=Math.round(position)
  if(current!==index){
   current=index
   steps.forEach((b,i)=>{b.setAttribute('aria-pressed',i===current);rooms[i].inert=i!==current})
   $('#position').textContent='0'+(current+1)+' / 08 · '+steps[index].textContent.slice(3)
   $('.prev').disabled=!index
   $('.next').setAttribute('aria-label',index===max?'Restart tour':'Next room')
   $('.steps').scrollLeft=steps[index].offsetLeft-$('.steps').clientWidth/2+steps[index].clientWidth/2
  }
  rooms.forEach((el,i)=>{
   const d=position-i, distance=Math.abs(d)
   el.style.visibility=distance<1?'visible':'hidden'
   if(distance>=1)return
   el.style.opacity=Math.min(1,(1-distance)*1.5)
   el.style.zIndex=i
   el.style.pointerEvents=i===current?'auto':'none'
   el.firstElementChild.style.transform='translate('+x+'px,'+y+'px) scale('+(1.045+Math.max(0,d)*.47)+')'
   const copy=el.lastElementChild
   copy.style.opacity=1-Math.min(.85,distance*1.36)
   copy.style.transform='translate3d(0,'+(-d*68)+'px,'+(d*110)+'px)'
  })
  const gate=position%1
  $('.orbit').style.cssText='opacity:'+(Math.sin(Math.PI*gate)**8*.42)+';transform:scale('+(.28+gate*1.8)+')'
  if(position!==aim||Math.abs(x-px)>.05||Math.abs(y-py)>.05)request()
 }
 function request(){if(!frame)frame=requestAnimationFrame(render)}
 function track(){if(panel.open)return;aim=Math.min(max,Math.max(0,scrollY/unit()));if(reduced.matches)aim=Math.round(aim);request()}
 // Crossfade directly to the selected room, without scrolling through unrelated exhibits.
 function go(n){
  const next=Math.max(0,n%(max+1)),previous=current
  clearTimeout(settle)
  rooms.forEach(el=>{activeMotion.get(el)?.cancel();activeMotion.get(el.lastElementChild)?.cancel()})
  scrollTo({top:next*unit(),behavior:'instant'})
  if(frame)cancelAnimationFrame(frame)
  position=aim=next
  render()
  if(previous<0||previous===next||reduced.matches)return
  const direction=next>previous?1:-1
  const from=rooms[previous],to=rooms[next]
  play(from,[
   {visibility:'visible',zIndex:8,opacity:1,scale:1},
   {visibility:'visible',zIndex:8,opacity:0,scale:1+.06*direction}
  ],500)
  play(to,[
   {zIndex:9,opacity:0,scale:1.06,translate:direction*1.5+'% 0'},
   {zIndex:9,opacity:1,scale:1,translate:'0 0'}
  ],610)
  appear(to.lastElementChild,18,85)
 }
 let settle
 addEventListener('scroll',()=>{
  track()
  clearTimeout(settle)
  if(!reduced.matches)settle=setTimeout(()=>{
   if(!panel.open){aim=Math.round(aim);request()}
  },440)
 },{passive:true})
 addEventListener('resize',track)
 stage.addEventListener('pointermove',ev=>{
  if(reduced.matches||ev.pointerType!=='mouse')return
  px=(.5-ev.clientX/innerWidth)*26;py=(.5-ev.clientY/innerHeight)*16;request()
 })
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go))
 $('.prev').onclick=()=>go(current-1)
 $('.next').onclick=()=>go(current+1)
 addEventListener('keydown',ev=>{
  if(panel.open||$('nav.show')||$('#guide')?.open)return
  if(['ArrowRight','ArrowLeft','PageDown','PageUp'].includes(ev.key)){
   ev.preventDefault();go(current+(['ArrowRight','PageDown'].includes(ev.key)?1:-1))
  }
 })
 track()
 let stack=[],revision=0,originRoom=0
 async function openPage(path,back=false){
  const id=++revision
  $('nav').classList.remove('show')
  const opening=!panel.open
  if(opening){originRoom=current;clearTimeout(settle);panel.showModal()}
  if(!back)stack.push(path)
  $('#back').hidden=stack.length<2
  if(opening)inside.textContent='Loading…'
  panel.setAttribute('aria-busy','true')
  try{
   const response=await fetch(path)
   if(!response.ok)throw Error()
   const doc=new DOMParser().parseFromString(await response.text(),'text/html')
   if(id!==revision)return
   const content=doc.querySelector('main')
   inside.querySelector('#viewer')?.dispose?.()
   inside.replaceChildren(...content.childNodes)
   panel.removeAttribute('aria-busy')
   if(!opening)play(inside,[{opacity:.12,translate:(back?-22:22)+'px 0'},{opacity:1,translate:'0 0'}],340)
   if(!inside.querySelector('form'))inside.append(doc.querySelector('.closing'));inside.append(doc.querySelector('footer'))
   inside.dataset.path=path;inside.scrollTop=0;document.dispatchEvent(new Event('briz-page'))
   initView()
  }catch{if(id===revision)location.assign(path)}
 }
 document.addEventListener('click',ev=>{
  const a=ev.target.closest('a')
  if(!a||a.origin!==location.origin||a.pathname==='/'||ev.ctrlKey||ev.metaKey||ev.shiftKey)return
  ev.preventDefault()
  const target=a.hash&&inside.querySelector(a.hash)
  if(target)target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
  else openPage(a.pathname)
 })
 $('#exit').onclick=()=>fadeClose(panel)
 panel.onclose=()=>{current=-1;position=originRoom;go(originRoom);stack=[];revision++;inside.querySelector('#viewer')?.dispose?.();inside.replaceChildren()}
 $('#back').onclick=()=>{stack.pop();openPage(stack.at(-1),true)}
 if(navigator.xr)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{
  if(ok)import('/vr.js').then(({enable})=>enable($('#xr'),rooms,()=>current,go))
 }).catch(()=>{})
}

function filterCapabilities(root){
 const query=root.querySelector('input').value.trim().toLowerCase()
 const group=root.querySelector('[aria-pressed=true]').dataset.cat
 let count=0
 for(const family of root.querySelectorAll('[data-family]')){
  for(const item of family.querySelectorAll('a')){
   item.hidden=!item.textContent.toLowerCase().includes(query)
  }
  family.hidden=(group!=='all'&&group!==family.dataset.family)||!family.querySelector('a:not([hidden])')
  if(!family.hidden)count++
 }
 root.querySelector('[role=status]').hidden=!!count
}
document.addEventListener('input',e=>{if(e.target.matches('.cap input'))filterCapabilities(e.target.closest('.cap'))})
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-cat]')
 if(button){
  for(const b of button.parentElement.children)b.setAttribute('aria-pressed',String(b===button))
  filterCapabilities(button.closest('.cap'))
 }
 if(e.target.closest('nav a'))document.querySelectorAll('nav details').forEach(d=>d.open=false)
 if(!e.target.closest('nav,#menu'))document.querySelector('nav.show')?.classList.remove('show')
})

function showSlide(view,step=0){
 const picker=view.querySelector('select'),count=picker.options.length
 picker.selectedIndex=(picker.selectedIndex+step+count)%count
 const number=picker.value.padStart(2,'0'),img=view.querySelector('img')
 img.src='/deck/slide-'+number+'.jpg'
 img.alt=picker.selectedOptions[0].textContent
 view.querySelector('output').textContent=number+' / '+count
 view.querySelector('p').hidden=number!=='27'
 view.querySelector('.deckZoom').setAttribute('aria-pressed','false')
 view.querySelector('.deckFrame').classList.remove('zoomed')
 play(img,[{opacity:.5},{opacity:1}],230)
}
document.addEventListener('change',e=>{
 if(e.target.matches('.deckViewer select'))showSlide(e.target.closest('.deckViewer'))
})
document.addEventListener('click',e=>{
 if(e.target.closest('.readDeck')){
  const view=document.querySelector('.deckViewer')
  view.querySelector('select').focus({preventScroll:true})
  view.scrollIntoView({behavior:lowMotion.matches?'instant':'smooth',block:'start'})
 }
 const view=e.target.closest('.deckViewer')
 if(!view)return
 const arrow=e.target.closest('[data-step]')
 if(arrow)showSlide(view,Number(arrow.dataset.step))
 if(e.target.closest('.deckZoom,.deckFrame img')){
  const frame=view.querySelector('.deckFrame')
  view.querySelector('.deckZoom').setAttribute('aria-pressed',String(frame.classList.toggle('zoomed')))
  frame.scrollLeft=0
 }
})
