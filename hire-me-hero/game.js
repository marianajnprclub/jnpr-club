/* Hire Me Hero · JNPR Club. 08/12/2026.
   One file for the game page (/hire-me-hero/, /juega-mi-cv/) and the silent demo on The Club.
   HMH.mount(canvas, {demo, t, base, sizer}) */
(()=>{
const R='#F12009',B='#7ECAE4',INK='#1F1140',W='#FCFCFC',M='#E0218A',PAPER='#FFF8EE',GOLD='#F5C542',WOOD='#F3D9C4',WOOD2='#EACBB1',WALL='#9ED6EA',WALL2='#8CCCE2';
const FOLD=[B,M,R,INK];
/* 8-bit Mariana: hair in JNPR ink, red top, gold choker */
const MPAL={H:INK,h:'#3A2A66',S:'#D39A72',s:'#B97E58',E:INK,W:W,P:'#E58A7C',M:'#B4474A',G:GOLD,T:R,t:'#C41A08'};
const MAR=['......HHHHHHHH......','....HHHHHHhHHHHH....','...HHHHHHhhHHHHHH...','..HHHHHSSSHSSSHHHH..','..HHHSSSSSSSSSSHHH..','..HHHSSSSSSSSSSHHH..','..HHHSEESSSSEESHHH..','..HHHSEWSSSSEWSHHH..','..HHHPSSSSSSSSPHHH..','..HHHSSSSMMSSSSHHH..','..HHHHSSSSSSSSHHHH..','..HHHHHsSSSSsHHHHH..','..HHHHHGGGGGGHHHHH..','.HHHHHSSSSSSSSHHHHH.','.HHHSSSSSSSSSSSSHHH.','.HHSSSTSSSSSSTSSSHH.','.HSSSSTTSSSSTTSSSSH.','SSSSSSTTTTTTTTSSSSSS','SSSSSTTTTTTTTTTSSSSS','SSSSStTTTTTTTTtSSSSS'];
function face(k){const g=MAR.map(r=>r.split(''));
 if(k==='blink')for(const x of[6,7,12,13]){g[6][x]='S';g[7][x]='E'}
 if(k==='happy'){for(const x of[6,7,12,13]){g[6][x]='S';g[7][x]='S'}g[6][7]='E';g[6][12]='E';g[7][6]='E';g[7][13]='E';g[9][8]='M';g[9][11]='M';g[10][9]='M';g[10][10]='M';g[9][9]='W';g[9][10]='W'}
 if(k==='oops'){g[9][9]='M';g[9][10]='M';g[10][9]='M';g[10][10]='M';g[8][5]='S';g[8][14]='S'}
 return g}
const FACES={idle:face(''),blink:face('blink'),happy:face('happy'),oops:face('oops')};
const MEL=[0,2,4,7,4,2,0,-1,0,2,4,9,7,4,2,4,5,4,2,0,2,4,7,4,9,7,4,2,0,2,-1,0],BASS=[0,0,5,5,3,3,4,4],SCALE=[0,2,4,5,7,9,11,12,14,16],hz=s=>220*Math.pow(2,s/12);
const STEP=60/112/2,STEPS=128,GOLDS=[16,40,72,104],WIN=.12,FALL=2.1;

function mount(cv,o){
 o=o||{};const T=o.t||{},demo=!!o.demo,x=cv.getContext('2d'),$=id=>document.getElementById(id);
 let A=null,SW,SH,SC,LW,L0,HY,TOP,MX,MS=1,visible=true;
 let t0=0,notes=[],run=false,score=0,combo=0,best=0,hits=0,unlocked=new Set(),bump=[0,0,0,0],fx=[],mood='idle',moodT=0,throwT=0,throwL=0;
 const clock=()=>demo?performance.now()/1000:A.currentTime;
 const sec=()=>clock()-t0;
 function layout(){const w=cv.clientWidth||cv.parentNode.clientWidth,h=o.sizer?o.sizer(w):Math.round(w*.6);
  SC=w<480?3:4;SW=Math.ceil(w/SC);SH=Math.ceil(h/SC);cv.width=SW;cv.height=SH;cv.style.height=h+'px';x.imageSmoothingEnabled=false;
  LW=Math.min(44,Math.floor((SW-24)/4));L0=Math.floor((SW-LW*4)/2);MS=SH>=128?2:1;TOP=MS===2?52:34;HY=SH-24;MX=Math.floor(SW/2)}
 addEventListener('resize',layout);layout();
 // audio
 function tone(f,at,d,type,g){const q=A.createOscillator(),v=A.createGain();q.type=type;q.frequency.value=f;v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(g,at+.01);v.gain.exponentialRampToValueAtTime(.0001,at+d);q.connect(v).connect(A.destination);q.start(at);q.stop(at+d+.05)}
 function kick(at){const q=A.createOscillator(),v=A.createGain();q.frequency.setValueAtTime(150,at);q.frequency.exponentialRampToValueAtTime(40,at+.12);v.gain.setValueAtTime(.6,at);v.gain.exponentialRampToValueAtTime(.001,at+.2);q.connect(v).connect(A.destination);q.start(at);q.stop(at+.25)}
 function hat(at){const b=A.createBuffer(1,A.sampleRate*.05,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=A.createBufferSource(),f=A.createBiquadFilter(),v=A.createGain();f.type='highpass';f.frequency.value=7000;v.gain.value=.12;s.buffer=b;s.connect(f).connect(v).connect(A.destination);s.start(at)}
 function chime(){if(!A)return;const t=A.currentTime;[0,4,7,12].forEach((n,i)=>tone(hz(n+24),t+i*.06,.25,'triangle',.08))}
 let audioNodes=[];
 function start(){
  if(run)return;
  if(!demo){A=A||new (window.AudioContext||window.webkitAudioContext)();A.resume()}
  t0=clock()+(demo?.5:2);notes=[];score=0;combo=0;best=0;hits=0;unlocked=new Set();upd();
  for(let s=0;s<STEPS;s++){const at=t0+s*STEP,m=MEL[s%32];
   if(!demo){if(s%2==0)kick(at);else hat(at);if(s%8==0)tone(hz(BASS[(s/8)%8]-12),at,STEP*7,'triangle',.22);if(m>=0)tone(hz(SCALE[m]+12),at,STEP*.9,'square',.05)}
   if(m>=0&&s>=8&&(s%2==0||Math.random()<.2)){const g=GOLDS.includes(s);notes.push({t:s*STEP,l:m%4,g,p:g?GOLDS.indexOf(s):-1,st:0,r:(Math.random()-.5)*.5})}}
  run=true;if(!demo){$('hh-end').hidden=true;$('hh-intro').hidden=true}}
 function stop(){run=false;if(A){A.close();A=null}}
 function setMood(m,ms){mood=m;moodT=performance.now()+ms}
 function hit(l){bump[l]=1;if(!run)return;const now=sec();
  const n=notes.find(n=>!n.st&&n.l===l&&Math.abs(n.t-now)<WIN);
  if(!n){combo=0;upd();setMood('oops',400);return}
  n.st=1;hits++;combo++;best=Math.max(best,combo);score+=(Math.abs(n.t-now)<.05?100:60)*(1+Math.floor(combo/10));
  fx.push({l,t:performance.now(),g:n.g});if(n.g){unlocked.add(n.p);if(!demo){card(n.p);chime()}setMood('happy',1200)}
  const c=(T.combos||[]).find(c=>c[0]===combo);if(c){!demo&&say(c[1]);setMood('happy',1000)}upd()}
 function upd(){if(demo)return;$('hh-sc').textContent=score;$('hh-cb').textContent=combo}
 let st,ct;function say(s){const e=$('hh-combo');e.textContent=s;e.classList.add('show');clearTimeout(st);st=setTimeout(()=>e.classList.remove('show'),1100)}
 function card(i){const p=T.projects[i],c=$('hh-card');c.href=p.u;c.querySelector('.px').replaceChildren(pixel(p.i,40));c.querySelector('b').textContent=T.unlocked+' '+p.n;c.querySelector('p').textContent=p.t;c.classList.add('show');clearTimeout(ct);ct=setTimeout(()=>c.classList.remove('show'),3200)}
 // the whole photo, never cropped, redrawn as 8-bit
 const imgs={};function pixel(src,w){const k=document.createElement('canvas'),g=k.getContext('2d');k.className='pxc';
  const draw=im=>{const h=Math.round(w*im.naturalHeight/im.naturalWidth);k.width=w;k.height=h;g.imageSmoothingEnabled=true;g.drawImage(im,0,0,w,h)};
  if(imgs[src]&&imgs[src].complete)draw(imgs[src]);else{const im=imgs[src]||(imgs[src]=new Image());im.src=src;im.addEventListener('load',()=>draw(im),{once:true})}
  return k}
 if(!demo)T.projects.forEach(p=>{const im=new Image();im.src=p.i;imgs[p.i]=im});
 // drawing
 const px=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
 function star(cx,cy,c,s=1){px(c,cx-s,cy-3*s,2*s,6*s);px(c,cx-3*s,cy-s,6*s,2*s);px(c,cx-2*s,cy-2*s,s,s);px(c,cx+s,cy-2*s,s,s);px(c,cx-2*s,cy+s,s,s);px(c,cx+s,cy+s,s,s)}
 function scene(Tm){
  px(WALL,0,0,SW,TOP);for(let i=0;i<SW;i+=8)px(WALL2,i,0,1,TOP);
  const pL=Math.max(6,MX-80);px(INK,pL-1,5,22,22);px(R,pL,6,20,20);star(pL+10,16,W,2);
  const cX=Math.min(SW-14,MX+66);px(INK,cX-7,7,15,15);px(W,cX-6,8,13,13);px(INK,cX,10,1,5);px(INK,cX,14,4,1);
  if(SW>220){px(W,8,6,34,22);px('#CFEFFA',10,8,30,18);px(W,24,8,2,18);px(W,10,16,30,2);px(W,12+((Tm/120)%26|0),10,6,2)}
  px(WOOD,0,TOP,SW,SH-TOP);for(let y=TOP+6;y<SH;y+=10)px(WOOD2,0,y,SW,1);px('#D9B597',0,TOP,SW,3);
  for(let l=0;l<4;l++){px('rgba(255,255,255,.18)',L0+l*LW+6,TOP+12,LW-12,HY-TOP-12);if(bump[l]>.05)px(`rgba(241,32,9,${bump[l]*.1})`,L0+l*LW+4,TOP+12,LW-8,HY-TOP-12)}
  const lx=L0-6;if(lx>24){px(R,lx-20,TOP+16,12,12);px(W,lx-18,TOP+18,8,8);px('#8B4B2A',lx-17,TOP+19,6,6);px(R,lx-8,TOP+19,3,6);
   for(let i=0;i<3;i++){const k=((Tm/400+i/3)%1);px('rgba(255,255,255,.8)',lx-16+Math.sin(Tm/300+i)*2,TOP+14-k*10,2,2)}
   px(M,lx-22,TOP+44,14,14);px(W,lx-20,TOP+48,10,1);px(W,lx-20,TOP+51,7,1);px(GOLD,lx-24,TOP+66,12,14);px(INK,lx-22,TOP+70,8,1)}
  const rx=L0+LW*4+6;if(SW-rx>24){px('#3FA36B',rx+12,TOP+6,4,12);px('#3FA36B',rx+6,TOP+4,7,6);px('#57C083',rx+15,TOP+1,7,6);px(R,rx+7,TOP+16,14,12);px('#C41A08',rx+7,TOP+26,14,2);
   px('#C9CCD2',rx+4,TOP+40,22,16);px(INK,rx+6,TOP+42,18,11);star(rx+15,TOP+47,R);px('#AEB2B9',rx+2,TOP+56,26,3);
   px(B,rx+8,TOP+66,14,16);for(let i=0;i<3;i++)px(W,rx+10,TOP+69+i*4,10,1)}
  const now=performance.now();let f=mood;if(now>moodT)f='idle';if(f==='idle'&&(now%3200)<140)f='blink';
  const g=FACES[f],my=TOP-17*MS+(f==='happy'?-MS:0)+(run?Math.round(Math.sin(now/134)*.6)*MS:0);
  for(let j=0;j<g.length;j++)for(let i=0;i<20;i++){const k=g[j][i];if(k!=='.'){x.fillStyle=MPAL[k];x.fillRect(MX-10*MS+i*MS,my+j*MS,MS,MS)}}
  px('#D9B597',MX-14*MS,TOP+3,28*MS,2);
  const th=Math.max(0,1-(now-throwT)/180),hx=(throwL-1.5)*6*th*MS;
  px(MPAL.S,MX-12*MS+(throwL<2?hx:0),TOP+1,5*MS,3*MS);px(MPAL.S,MX+7*MS+(throwL>=2?hx:0),TOP+1,5*MS,3*MS);
  for(let l=0;l<4;l++){const bx=L0+l*LW+4,w=LW-8,k=bump[l],y=HY-k*3,c=FOLD[l];
   px('rgba(31,17,64,.15)',bx+2,y+4,w,22);px(c,bx,y-4,Math.min(16,w/2),5);px(c,bx,y,w,22);px(PAPER,bx+3,y+2,w-6,5);
   px(c,bx,y+7,w,17-k*2);px('rgba(255,255,255,.3)',bx,y+7,w,1);
   const ax=bx+w/2,ay=y+15;x.fillStyle=l===0?INK:W;const a=[[[-4,0],[1,-4],[1,4]],[[0,4],[-4,-1],[4,-1]],[[0,-4],[-4,1],[4,1]],[[4,0],[-1,-4],[-1,4]]][l];
   x.beginPath();x.moveTo(ax+a[0][0],ay+a[0][1]);x.lineTo(ax+a[1][0],ay+a[1][1]);x.lineTo(ax+a[2][0],ay+a[2][1]);x.fill();bump[l]*=.82}}
 function sheet(cx,cy,g,rot,s){x.save();x.translate(Math.round(cx),Math.round(cy));x.rotate(rot);x.scale(s,s);
  px('rgba(31,17,64,.18)',-8,-9,18,22);px(g?GOLD:PAPER,-9,-11,18,22);px(g?R:B,-9,-11,18,5);
  px(INK,-7,-4,5,5);px(INK,-1,-4,7,1);px(INK,-1,-2,5,1);for(let i=0;i<3;i++)px('#B9AFC9',-7,3+i*3,14,1);
  if(g){star(4,6,R);if((performance.now()/120|0)%4===0)px(W,-6,-9,2,2)}x.restore()}
 function frame(){if(!visible)return;const Tm=performance.now(),now=run?sec():0;scene(Tm);
  if(run){for(const n of notes){if(n.st)continue;const d=n.t-now;
    if(demo&&d<.012&&d>-WIN&&Math.random()<.94){hit(n.l);continue}
    if(d<-WIN){n.st=2;combo=0;upd();setMood('oops',350);continue}if(d>FALL)continue;
    const k=1-d/FALL,ex=L0+n.l*LW+LW/2,sx=MX+(n.l-1.5)*4;if(!n.th){n.th=1;throwT=Tm;throwL=n.l}
    sheet(sx+(ex-sx)*Math.min(1,k*1.4),TOP+2+(HY-TOP+2)*k,n.g,n.r*(1-k),.6+.4*Math.min(1,k*2))}
   fx=fx.filter(p=>Tm-p.t<450);
   for(const p of fx){const k=(Tm-p.t)/450,cx=L0+p.l*LW+LW/2;x.globalAlpha=1-k;for(let i=0;i<8;i++){const a=i/8*6.28;px([R,B,M,GOLD][i%4],cx+Math.cos(a)*(4+k*16),HY+2+Math.sin(a)*(3+k*12)-k*6,2,2)}x.globalAlpha=1}
   if(now>STEPS*STEP+1){if(demo){run=false;start()}else end()}}
  requestAnimationFrame(frame)}
 function end(){run=false;const tot=notes.length,pc=Math.round(hits/tot*100),r=T.results;
  $('hh-et').textContent=pc>=90?r[0]:pc>=70?r[1]:pc>=40?r[2]:r[3];
  $('hh-es').textContent=T.summary(hits,tot,pc,best,score);
  const got=$('hh-got');got.replaceChildren(...T.projects.map((p,i)=>{const a=document.createElement('a');a.href=p.u;a.target='_blank';a.rel='noopener';a.className=unlocked.has(i)?'on':'';a.title=p.n;
   const fr=document.createElement('span');fr.className='px';fr.append(pixel(p.i,32));const s=document.createElement('span');s.className='nm';s.textContent=p.n;a.append(fr,s);return a}));
  $('hh-end').hidden=false}
 // pause when the demo is off screen or the tab is hidden
 if(demo&&'IntersectionObserver'in window)new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!visible){visible=true;requestAnimationFrame(frame)}visible=v},{rootMargin:'100px'}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!demo){/* a hidden tab drops frames: end the run cleanly */}});
 if(demo){start();requestAnimationFrame(frame)}else{(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(frame))}
 return{start,hit,layout,stop,get run(){return run}};
}
window.HMH={mount};
})();
