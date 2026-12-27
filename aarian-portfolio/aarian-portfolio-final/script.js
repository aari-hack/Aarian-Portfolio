{
const S=SITE,nav=S.nav.map(n=>`<li><a href="#${n.toLowerCase()}">${n}</a></li>`).join('');
put('#nav ul',nav);put('#fn',nav);
put('.soc',[S.links[2],S.links[3],['mail','Email','','mailto:'+S.email]].map(l=>`<a href="${l[3]}"${ext(l[3])}>${ico(l[0])}${l[1]}</a>`).join(''));
put('#tape',tech());
const TK=[['react'],['','bot'],['python'],['','n8n'],['csharp'],['','database'],['','code'],['photoshop'],['','brain'],['','terminal']],tkI=([k,f])=>logo(k,f);
put('.tk',TK.map((x,i)=>`<i style="--i:${i}">${tkI(x)}</i>`).join(''));
/* faint code symbols drift up behind the black sections */
$$('.fl').forEach((f,n)=>f.innerHTML=['{ }','</>','=>','( )','#','&&','[ ]','::','if','++','/* */','.net'].map((g,i)=>`<i style="left:${(i*29+n*11+3)%94}%;font-size:${34+i*23%56}px;animation-duration:${17+i*5%13}s;animation-delay:${-i*3.7}s">${esc(g)}</i>`).join(''));
/* one tile that flips through the stack; the icon changes while it is edge-on */
{const cn=$('.cn');let i=0;cn.innerHTML=tkI(TK[0]);cn.addEventListener('animationiteration',()=>{i=(i+1)%TK.length;cn.innerHTML=tkI(TK[i])})}
/* small terminal above the name */
{const R=[['dotnet new webapp','Project created'],['n8n start','Workflow running'],['python train.py','Model trained'],['git push','Everything up to date']],tl=$('#tl'),to=$('#to');let r=0,k=0,w=0;tl.textContent=R[0][0];to.textContent=R[0][1];
if(!calm){tl.textContent=to.textContent='';setInterval(()=>{if(still||document.hidden)return;if(w){w--;return}const[a,b]=R[r];if(k<a.length){tl.textContent=a.slice(0,++k);if(k===a.length)w=5}else if(!to.textContent){to.textContent=b;w=24}else{to.textContent=tl.textContent='';k=0;r=(r+1)%R.length}},85)}}

put('#bg',"A developer's logic with a designer's eye.");put('#ab',about());
put('#sk',S.skills.map(([g,n,it])=>`<div class="sk"><div><h3>${esc(g)}</h3><p>${esc(n)}</p></div><ul>${it.map(([t,k,f])=>`<li>${logo(k,f)}${esc(t)}</li>`).join('')}</ul></div>`).join(''));
/* timeline chart from the real dates in CONFIG.journey */
const MO='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),ym=s=>{const[m,y]=s.split(' ');return +y*12+MO.indexOf(m)},n=new Date(),now=n.getFullYear()*12+n.getMonth()+1,t0=2024*12+6,pc=v=>(v-t0)/(now-t0)*100;
const dated=S.journey.map(j=>{const[a,b]=j[0].split(' to ');return b?{j,a:ym(a),b:b==='Present'?now:ym(b)+1,p:b==='Present'}:{j,a:t0,b:now,p:true}});
const yrs=[];for(let y=2025;y*12<now;y++)yrs.push(y);
$('#ga').style.setProperty('--g',yrs.map(y=>`linear-gradient(#0c0c0e2e,#0c0c0e2e) ${pc(y*12)}% 0/1.5px 100% no-repeat`).join(','));
put('#ga',`<li class="yr" aria-hidden="true">${['<span style="left:0">2024</span>',...yrs.map(y=>`<span style="left:${pc(y*12)}%">${y}</span>`)].join('')}</li>`+dated.map(({j:[d,t,o,x,u],a,b,p})=>`<li class="row"><div><h3>${esc(t)}</h3><p>${o?`<b>${u?`<a href="${u}"${ext(u)}>${esc(o)}</a>`:esc(o)}</b> `:''}${esc(x)}</p></div><div class="trk"><div class="bar${p?' now':''}" style="left:${pc(a)}%;width:${pc(b)-pc(a)}%"></div><time>${esc(d)}</time></div></li>`).join(''));
put('#ed',edu());
put('#re',S.recognition.map(r=>`<li><i>${r[0]}</i><div><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div></li>`).join(''));
put('#mo',S.more);put('#cl',"Bring me the bottleneck. I'll build the system that clears it.");
put('#list',S.projects.map(([n,c,u,k,note],i)=>{const t=u?'a':'div';return `<${t} class="box"${u?` href="${u}" target="_blank" rel="noopener noreferrer" data-peek="${k}"`:''} style="--i:${i}"><b>${esc(n)}</b><span>${esc(c)}</span><em>${u?host(u):esc(note)}${u?ico('arrow'):''}</em></${t}>`}).join(''));
put('#sv',S.services.map(([i,t,d])=>`<li>${ico(i)}<h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join(''));
put('#tabs',S.links.map(l=>`<li><a href="${l[3]}"${ext(l[3])}>${ico(l[0])}<span><b>${esc(l[1])}</b>${esc(l[2])}</span></a></li>`).join(''));
wire();kinetic();rest();note();
/* the robot watches the pointer, and listens while you write */
{const ey=$('.ey'),say=$('#say'),ms=$('#msg');addEventListener('pointermove',e=>{const b=ey.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;const x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,m=Math.hypot(x,y)||1,q=Math.min(1,m/160);ey.style.translate=`${x/m*q*12}px ${y/m*q*9}px`},{passive:true});
const talk=()=>say.textContent=ms.value.trim()?'Ooh, go on...':document.activeElement===ms?"I'm listening!":'Got an idea? Tell me!';ms.addEventListener('focus',()=>{ey.style.translate='-11px 7px';talk()});ms.addEventListener('input',talk);ms.addEventListener('blur',talk)}
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});$$('main>section').forEach(s=>nio.observe(s));
const rot=$('#rot');rotate(rot,(e,w)=>{e.animate([{transform:'none'},{transform:'translateY(-130%)'}],{duration:200,easing:'ease-in'}).onfinish=()=>{e.textContent=w;e.animate([{transform:'translateY(130%)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.2,1)'})}});
/* the automation wire: port to port, drawn by scroll */
const w2=$('#w2');const W=$('#wire'),w1=$('#w1'),pu=$('#pulse'),pd=$('#pd'),ports=$$('.port');let L=0,tab=[],P=[];
const lay=()=>{const H=$('main').offsetHeight+$('main').offsetTop,vw=document.documentElement.clientWidth;W.style.height=H+'px';
P=ports.map(p=>{const r=p.getBoundingClientRect();return{x:r.left+r.width/2+scrollX,y:r.top+r.height/2+scrollY,p}}).filter(p=>p.p.offsetParent);
let d=`M${P[0].x} ${P[0].y}`;const lens=[0];
P.slice(1).forEach((b,i)=>{const a=P[i],h=b.y-a.y,g=vw<700?9:16,right=a.x>vw/2,e=right?vw-g:g,e2=b.x>vw/2?vw-g:g;pu.setAttribute("r",vw<700?9:14);/* leave the port sideways, run down the page edge, cross just above the next port */
const pad=parseFloat(getComputedStyle(b.p.closest('section')).paddingTop);
d+=` C${e} ${a.y} ${e} ${a.y+20} ${e} ${a.y+Math.min(130,h*.2)}`;d+=` L${e} ${b.y-pad*1.9}`;
d+=e===e2?` L${e} ${b.y-60} C${e} ${b.y-20} ${e} ${b.y} ${b.x} ${b.y}`:` C${e} ${b.y-pad*.75} ${e2} ${b.y-pad*1.55} ${e2} ${b.y-pad*.35} C${e2} ${b.y-8} ${e2} ${b.y} ${b.x} ${b.y}`;
w1.setAttribute('d',d);lens.push(w1.getTotalLength())});
L=lens.at(-1);P.forEach((p,i)=>p.l=lens[i]);w1.style.strokeDasharray=L+' '+L;w2.setAttribute('d',d);tab=[];let my=0;for(let i=0;i<=700;i++){my=Math.max(my,w1.getPointAtLength(L*i/700).y);tab.push(my)}cur=tgt();draw()};
let cur=0,run=false;const tgt=()=>{if(calm||scrollY+innerHeight>=document.documentElement.scrollHeight-4)return L;const y=scrollY+innerHeight*.62;let i=tab.findIndex(t=>t>y);return L*(i<0?700:Math.max(0,i-1))/700};
const draw=()=>{if(!L)return;w1.style.strokeDashoffset=L-cur;const q=w1.getPointAtLength(cur);pu.setAttribute('cx',q.x);pu.setAttribute('cy',q.y);pd.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${innerWidth<700?.72:1})`);P.forEach(p=>p.p.classList.toggle('on',cur>=p.l-4))};
const step=()=>{const t=tgt();cur+=(t-cur)*.13;if(Math.abs(t-cur)<1)cur=t;draw();if(cur!==t)requestAnimationFrame(step);else run=false};
addEventListener('scroll',()=>{if(!run){run=true;requestAnimationFrame(step)}},{passive:true});
const lro=new ResizeObserver(()=>lay());lro.observe($('main'));document.fonts.ready.then(lay);
/* data packets keep running along the finished part of the wire */
const pack=t=>{if(!still){const gap=520,o=(t/1000*260)%gap,n=Math.ceil(cur/gap)+1;let a='0 '+0;const s=[];for(let i=0;i<n;i++){const x=i*gap+o;if(x+34<cur)s.push(x)}let q=0;a='';s.forEach(x=>{a+=`${a?'':'0 '}${x-q} 34 `;q=x+34});w2.style.strokeDasharray=(a||'0 ')+(L+9)}requestAnimationFrame(pack)};if(!calm)requestAnimationFrame(pack);else w2.remove();
/* kinetic name: a weight wave rolls through the letters */
$$('h1 span').forEach((s,k)=>s.innerHTML=[...s.textContent].map((c,i)=>`<i style="animation-delay:${(i+k*2)*.14-6}s">${c}</i>`).join(''));
/* wireframe globe */
const gc=$('#globe'),gx=gc.getContext('2d');const globe=t=>{if(!still||!globe.d){globe.d=1;gx.clearRect(0,0,320,320);gx.lineWidth=3;gx.strokeStyle='#0c0c0e';const R=150,a=t/2600;const ln=f=>{gx.beginPath();for(let i=0;i<=48;i++){const[x,y,z]=f(i/48);const Y=y*.92-z*.38;i?gx.lineTo(160+x*R,160+Y*R):gx.moveTo(160+x*R,160+Y*R)}gx.stroke()};for(let m=0;m<6;m++)ln(k=>{const u=k*2*Math.PI,l=a+m*Math.PI/6;return[Math.sin(u)*Math.cos(l),Math.cos(u),Math.sin(u)*Math.sin(l)]});for(let p=-2;p<3;p++)ln(k=>{const u=k*2*Math.PI,h=p/3,r=Math.sqrt(1-h*h);return[r*Math.cos(u),h,r*Math.sin(u)]})}if(!calm)requestAnimationFrame(globe)};globe(0);
if(!calm){
  const up=(s,d)=>$(s).animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(38%)'},{clipPath:'inset(0 -10% -10% 0)',transform:'none'}],{duration:760,delay:d,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  up('h1 span:first-child',80);up('h1 span:last-child',190);
  $('.lime').animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{duration:640,delay:240,easing:'cubic-bezier(.7,0,.2,1)',fill:'backwards'});
  /* three print passes: white base, blue plate, black halftone sliding into register */
  $('.gh').animate([{opacity:0,transform:'translate(-120px,0)'},{opacity:.9,transform:'translate(14px,5px)'}],{duration:700,delay:760,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  $('.hf').animate([{transform:'translateY(102%)'},{transform:'translateY(-2%)',offset:.75},{transform:'none'}],{duration:900,delay:420,easing:'cubic-bezier(.2,.9,.2,1)',fill:'backwards'});
  $('.hero').addEventListener('pointermove',e=>{const s=$('.prn').style;s.setProperty('--ox',(e.clientX/innerWidth-.5)*-46+'px');s.setProperty('--oy',(e.clientY/innerHeight-.5)*-24+'px')});
  const wipe=[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(-5% -5% -5% 0)'}];
  enter('h2',[{clipPath:'inset(0 0 100% 0)',transform:'translateY(34%)'},{clipPath:'inset(0 -5% -5% 0)',transform:'none'}],{duration:820,easing:'cubic-bezier(.16,1,.3,1)'});
  $$('.bar').forEach((b,i)=>b.dataset.i=i);enter('.bar',e=>[{transform:'scaleX(0)'},{transform:'none'}],{duration:900,delay:150,easing:'cubic-bezier(.7,0,.2,1)'});
  enter('.fx',wipe,{duration:640,stagger:130,easing:'cubic-bezier(.7,0,.2,1)'});
  enter('.sk li',[{opacity:0,transform:'translateX(-26px)'},{opacity:1,transform:'none'}],{duration:380,stagger:35,wrap:14});
  enter('.sem em',[{transform:'scaleX(0)',transformOrigin:'0 50%'},{transform:'none',transformOrigin:'0 50%'}],{duration:260,delay:350,stagger:170,wrap:8});
  enter('.box',wipe,{duration:480,stagger:70,wrap:4});
}
}
