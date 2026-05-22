const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
const glow = document.getElementById('mouseGlow');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';
  glow.style.left=mx+'px';glow.style.top=my+'px';
});
(function loop(){rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.skill-card,.project-card,.edu-card,.social-link,.tech-tag').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

const nav=document.getElementById('navbar');
const navLinks=document.querySelectorAll('.nav-link');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>20);
  document.getElementById('backTop').classList.toggle('visible',window.scrollY>400);
  document.querySelectorAll('section[id]').forEach(s=>{
    const t=s.offsetTop-100;
    if(window.scrollY>=t&&window.scrollY<t+s.offsetHeight)
      navLinks.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+s.id));
  });
});
document.getElementById('backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const ham=document.getElementById('hamburger'),mob=document.getElementById('mobileMenu');
ham.addEventListener('click',()=>{ham.classList.toggle('open');mob.classList.toggle('open');});
function closeMobile(){ham.classList.remove('open');mob.classList.remove('open');}

const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('visible');
    if(e.target.classList.contains('skill-card')){
      const b=e.target.querySelector('.skill-bar');
      if(b&&!b.style.width)setTimeout(()=>{b.style.width=e.target.dataset.skill+'%';},200);
    }
    obs.unobserve(e.target);
  });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

const phrases=['PHP & MySQL Developer','Frontend Instructor','CMS & Portal Builder','Responsive UI Craftsman','Full-Stack Problem Solver'];
let pi=0,ci=0,del=false;
const typed=document.getElementById('typed');
function tl(){
  const p=phrases[pi];
  if(!del){typed.textContent=p.substring(0,++ci);if(ci===p.length){del=true;setTimeout(tl,2000);return;}}
  else{typed.textContent=p.substring(0,--ci);if(ci===0){del=false;pi=(pi+1)%phrases.length;}}
  setTimeout(tl,del?40:80);
}tl();

const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
resize();window.addEventListener('resize',resize);
const pts=Array.from({length:80},()=>({
  x:Math.random()*canvas.width,y:Math.random()*canvas.height,
  vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,
  r:Math.random()*1.5+.5,a:Math.random()*.5+.1,c:Math.random()>.5?'168,85,247':'124,58,237'
}));
function ap(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  pts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>canvas.width)p.vx*=-1;
    if(p.y<0||p.y>canvas.height)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(${p.c},${p.a})`;ctx.fill();
  });
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<100){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(124,58,237,${.08*(1-d/100)})`;ctx.lineWidth=.5;ctx.stroke();}
  }
  requestAnimationFrame(ap);
}ap();

function handleSubmit(e){
  e.preventDefault();
  const btn=e.target.querySelector('button');
  btn.textContent='✓ Message Sent!';
  btn.style.background='linear-gradient(135deg,#059669,#047857)';
  btn.style.boxShadow='0 0 32px rgba(5,150,105,0.4)';
  setTimeout(()=>{
    btn.innerHTML='Send Message <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
    btn.style.background='';btn.style.boxShadow='';
  },3000);
}
