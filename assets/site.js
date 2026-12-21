const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
function toggle(open) {
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Close menu':'Open menu')
}
menu.onclick = () => toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) toggle(false) })
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {toggle(false);menu.focus()}
})
document.querySelector('#year').textContent=new Date().getFullYear()
document.querySelector('a[href="#privacy"]').onclick=()=>document.querySelector('#privacy').open=true
const form=document.querySelector('form')
const service=form.elements.service
document.querySelectorAll('.services a').forEach(a=>{
  const title=a.querySelector('h3').textContent
  service.add(new Option(title,title))
  a.onclick=()=>service.value=title
})
document.querySelector('#water a').onclick=()=>service.value='Water bottle advertising'
form.onsubmit=async e=>{
  e.preventDefault()
  const out=form.querySelector('output')
  const button=form.querySelector('button')
  if(button.disabled)return
  button.disabled=true
  out.textContent='Sending…'
  try {
    const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:AbortSignal.timeout(15000)})
    if(response.status===429){out.textContent='Please wait ten minutes before trying again.';return}
    if(response.status===400){out.textContent='Check the required fields and email address.';return}
    if(!response.ok || !(await response.json()).saved) throw Error()
    form.reset()
    out.textContent='Thank you. We received your enquiry and will reply by email.'
  } catch {
    out.textContent='We couldn’t confirm delivery. Your details are still here. Please try again later.'
  } finally {button.disabled=false}
}
if(location.hostname==='themarketingedittcom.vercel.app'){
  const analytics=document.createElement('script')
  analytics.src='/_vercel/insights/script.js'
  document.head.append(analytics)
}

const clip=document.querySelector('.campaign video')
const control=document.querySelector('.playback')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let requested=!motion.matches
function syncClip(){
  if(requested && visible && !document.hidden){
    if(!clip.src) clip.src='/assets/pace.mp4'
    clip.play().catch(()=>{})
  }else clip.pause()
}
let visible=false
function labelClip(){
  control.textContent=clip.paused?'Play':'Pause'
  control.setAttribute('aria-label',control.textContent+' campaign animation')
}
control.hidden=false
labelClip()
clip.onplay=clip.onpause=labelClip
clip.onerror=()=>{control.hidden=true}
control.onclick=()=>{requested=clip.paused;syncClip()}
motion.onchange=()=>{requested=!motion.matches;syncClip()}
document.addEventListener('visibilitychange',syncClip)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncClip()}).observe(clip)
