const $=s=>document.querySelector(s), put=(s,h)=>$(s).innerHTML=h
let seed=112,rand=()=> (seed=seed*16807%2147483647)/2147483647
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
put('#clouds',many(32,()=>`<ellipse cx="${rand()*1450}" cy="${150+rand()*360}" rx="${20+rand()*135}" ry="${1+rand()*4}" fill="#fff3c6" opacity=".24"/>`))
put('#water',many(170,()=>`<ellipse cx="${980+(rand()-.5)*rand()*650}" cy="${622+rand()*160}" rx="${rand()*38}" ry="${rand()*2}" fill="#fff3b1" opacity=".72"/>`))
put('#tower','<path d="M-4 -176L0 -242L4 -176Z"/>'+many(4,i=>`<g transform="translate(0 ${-i*50}) scale(${1-i*.13} 1)"><path d="M-56 4V-40H56V4M-113 -59Q-58 -31 0 -85Q55 -32 113 -59Q95 -32 65 -31H-65Q-96 -32 -113 -59"/>${many(5,j=>`<rect x="${j*20-44}" y="-29" width="9" height="22" fill="#ffbd7c"/>`)}</g>`))
put('#bloom',many(135,()=>{let x=1060+rand()*400,y=95-(x-1110)*.26+(rand()-.5)*115;return `<g transform="translate(${x} ${y}) scale(${.3+rand()})" fill="${['#802f4b','#bd4458','#ee827b','#ffb88e'][Math.floor(rand()*4)]}">${many(5,k=>`<ellipse cy="-8" rx="6" ry="9" transform="rotate(${72*k})"/>`)}<circle r="3" fill="#ffce87"/></g>`}))
function garden(){
let w=innerWidth,h=$('main').offsetHeight
put('#flowers',many(w<750?25:55,i=>{
let side=i%2?1:-1,dx=rand()**1.7*.48,x=w*(side>0?1-dx:dx),l=(.11+rand()*.32)*h*(1-dx*1.95),a=rand()*40-20,s=(w<750?.48:.75)*(.55+rand()*.85),pink=rand()>.5
return `<g transform="translate(${x} ${h+20}) rotate(${a})"><g class="flower" style="animation-delay:-${rand()*5}s"><path d="M0 0Q-12 ${-l*.5} 0 ${-l}" stroke="#294047" stroke-width="4" fill="none"/>${many(5,j=>`<path transform="translate(-5 ${-l*.15*j}) scale(${j%2?1:-1} 1)" d="M0 0Q-12 -46 -52 -80Q-21 -28 0 0" fill="${j%2?'#25414a':'#41605b'}"/>`)}<g transform="translate(0 ${-l}) scale(${s})">${many(4,k=>`<g transform="translate(0 ${-k*5}) scale(${1-k*.15})" fill="${(pink?['#9a2044','#d7455d','#ff8279','#ffc0a1']:['#771d40','#aa2246','#e14258','#ff7267'])[k]}">${many(11,j=>`<path transform="rotate(${j*14-70}) scale(1 ${.74+rand()*.34})" d="M0 5Q-20 -24 -13 -41L-9 -39L-6 -46L-3 -41L1 -48L4 -43L9 -47L12 -42L15 -44Q17 -16 0 5"/>`)}</g>`)}<path fill="#34524a" d="M0 17L-21 -6L-5 0L0 -9L5 0L21 -6Z"/></g></g></g>`}))
}
const notes=[
['✿','Los claveles','Me dijiste que te gustan las flores, así que hoy me puse a sembrar claveles con lo poquito que sé de programación jajajaja, estos sí te van a durar c:'],
['☂','Un poquito de lluvia','Me contaste que te gusta la lluvia pero que te enfermas, así que te traje una que puedes tocar sin mojarte, cuando cierres este papelito prueba pasando el dedito por la pantalla ^^'],
['♡','El famoso papelito','Antes anotaba lo que quería decirte porque al verte se me olvidaba todo, y mira, ahora hasta les hice una página a mis papelitos jajajaja'],
['✧','¿Un café, corazón?','Me gustaría invitarte a tomar un cafecito y ver el atardecer contigo, tengo ganas de escuchar tus historias y contarte las mías, ¿escogemos un día que nos quede bien a los dos?']]
const d=$('dialog'),start=$('#start'),next=$('#next'),help=$('#help'),pet=$('#pet')
const places=[start,$('#drop'),$('#star'),$('#sun')]
const clues=[
 '',
 'Una gotita se escondió entre los claveles, ¿la encuentras?',
 'Una estrellita guarda el último papelito, ¿la ves junto a la gatita?',
 'Queda una sorpresa donde se esconde el sol al atardecer',
 'Ya los encontraste todos, toca cada papelito para volver a leerlo'
]
const tips=['','Toca la gotita celeste abajo a la izquierda','Toca la estrella a la derecha de la gatita','Toca el corazón que brilla en el sol']
const progress=$('article small'),description=$('article p')
description.setAttribute('aria-live','polite')
let step=0,index=0,timer
// Start fresh even when the browser restores a previous visit from its page cache.
window.addEventListener('pageshow',event=>{
 if(event.persisted && opened)location.reload()
})
function render(){
 if(!step)return
 const all=step===4
 $('main').classList.add('seeking')
 progress.textContent=all?'✧　Para Mildred　✧':step===3?'✧　3 de 3 · Una invitación　✧':step+' de 3　·　Busca el siguiente'
 description.textContent=clues[step]
 start.hidden=!all
 start.textContent='1 · Los claveles'
 help.hidden=all
 places.forEach((place,i)=>{
  place.classList.remove('guide')
  if(!i)return
  const active=all||step===i
  place.hidden=!active
  const mark=place.querySelector('.token')
  mark.hidden=!active
  if(all){
   place.classList.add('found')
   mark.textContent=i===3?'♡':String(i+1)
   place.setAttribute('aria-label',i===3?'Volver a ver la invitación':'Papelito '+(i+1)+', '+notes[i][1])
  }
 })
}
function show(i){
 if(d.open||(step!==4&&step!==i))return
 index=i
 const [icon,title,body]=notes[i]
 $('#stamp').textContent=icon;$('h2').textContent=title;$('#note').textContent=body
 $('#number').textContent=i===3?'Para ti, Mildred':'Papelito 0'+(i+1)+' / 03'
 next.textContent=i===3?'Responder en Instagram ↗':'Cerrar el papelito'
 $('#instructions').textContent=i===3?'Cierra con la × para ver todos tus papelitos':step===4?'':'Al cerrar aparecerá una pista en el jardín'
 d.showModal()
}
d.addEventListener('close',()=>{
 if(step===index){
  step++
  render()
  ;(step===4?start:help).focus({preventScroll:true})
 }
})
$('#close').onclick=()=>d.close()
next.onclick=()=>index===3?window.open('https://ig.me/m/luis.antonio228','_blank','noopener'):d.close()
help.onclick=()=>{
 if(step<1||step>3)return
 description.textContent=tips[step]
 places[step].classList.add('guide')
}
pet.onclick=()=>{
 clearTimeout(timer)
 $('#hint').classList.add('show')
 timer=setTimeout(()=>$('#hint').classList.remove('show'),2300)
}
places.forEach((place,i)=>place.onclick=()=>{
 $('#hint').classList.remove('show')
 show(i)
})
render()
const canvas=$('#rain'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let wet=!reduce,rings=[],drops=Array.from({length:95},()=>[rand(),rand(),rand()])
function resize(){canvas.width=innerWidth;canvas.height=$('main').offsetHeight;garden()}
resize();addEventListener('resize',resize)
let weather=$('#weather')
function label(){weather.setAttribute('aria-pressed',wet);weather.textContent=wet?'☂　Lluvia':'☀　Sin lluvia'}
label();weather.onclick=()=>{wet=!wet;label();if(wet)draw()}
let last=0;function touch(e){if(wet&&performance.now()-last>60){last=performance.now();rings.push([e.clientX,e.clientY+scrollY,0])}}
addEventListener('pointermove',touch);addEventListener('pointerdown',touch)
function draw(){
let w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);if(!wet)return
ctx.strokeStyle='#fff6d9';ctx.lineWidth=1
for(let p of drops){let x=p[0]*w,y=p[1]*h;ctx.globalAlpha=.14+p[2]*.24;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2,y+8+p[2]*9);ctx.stroke();p[0]=(p[0]+1-.6/w)%1;p[1]=(p[1]+(2+p[2]*4)/h)%1}
for(let p of rings){ctx.globalAlpha=1-p[2]/46;ctx.beginPath();ctx.ellipse(p[0],p[1],p[2],p[2]*.5,0,0,7);ctx.stroke();p[2]++}
rings=rings.filter(p=>p[2]<46);requestAnimationFrame(draw)}
draw()

const welcome=$('#welcome'),tip=$('#tip'),mount=$('#spotify')
const startSeconds=30
let controller,opened=false,wantsMusic=false,checkedStart=false
put('#petals',many(22,()=>`<b style="left:${rand()*100}%;animation-duration:${7+rand()*8}s;animation-delay:-${rand()*15}s"></b>`))
function attempt(){
 if(!wantsMusic||!controller)return
 try{controller.play()}catch{tip.textContent='Toca ▶ en Spotify para escuchar Andrea'}
}
function fallback(){
 if(controller||mount.querySelector('iframe'))return
 put('#spotify','<iframe title="Andrea en Spotify" src="https://open.spotify.com/embed/track/44XjoNvtwevktFKjvVe1vH?t=30" allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe>')
}
window.onSpotifyIframeApiReady=api=>{
 if(!$('#mount'))return
 try{
 api.createController($('#mount'),{width:'100%',height:80,startAt:startSeconds,uri:'spotify:track:44XjoNvtwevktFKjvVe1vH'},player=>{
 controller=player
 player.addListener('ready',()=>{if(opened)attempt()})
 player.addListener('playback_update',event=>{
 if(!opened)return
 const {duration,position,isPaused,isBuffering}=event.data
 if(!checkedStart&&!isPaused&&!isBuffering&&duration>0){
  checkedStart=true
  // Leave limited previews alone and respect any later manual seeking.
  if(duration>60000&&position<5000){
   try{player.seek(startSeconds)}catch{}
  }
 }
 if(!event.data.isPaused){wantsMusic=false;tip.textContent='♫　Andrea · Bad Bunny y Buscabulla'}
 else tip.textContent='Toca ▶ en Spotify para escuchar Andrea'
 })
 })
 }catch{fallback()}
}
const sdk=document.createElement('script')
sdk.src='https://open.spotify.com/embed/iframe-api/v1'
sdk.onerror=fallback
document.head.append(sdk)
setTimeout(fallback,7000)
function reveal(sound){
 if(opened)return
 opened=true;wantsMusic=sound
 if(sound)attempt()
 else tip.textContent='Si te apetece escuchar Andrea, toca ▶'
 welcome.classList.add('opening')
 if(!reduce)$('#unwrap').insertAdjacentHTML('beforeend',many(19,()=>`<b class="burst" style="--x:${rand()*520-260}px;--y:${-60-rand()*240}px"></b>`))
 setTimeout(()=>{
 welcome.hidden=true;$('#experience').inert=false
 start.focus({preventScroll:true})
 resize()
 },reduce?0:1300)
}
$('#unwrap').onclick=()=>reveal(true)
$('#silent').onclick=()=>reveal(false)
