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

function mount(cv,o){
 o=o||{};const T=o.t||{},demo=!!o.demo,x=cv.getContext('2d'),$=id=>document.getElementById(id);
 let SW,SH,SC,LW,L0,HY,TOP,MX,MS=1,visible=true,paused=false,P=null,L=null,endAt=0,WIN=.13,FALL=2,muted=false;
 let t0=0,notes=[],run=false,score=0,combo=0,best=0,hits=0,unlocked=new Set(),bump=[0,0,0,0],fx=[],mood='idle',moodT=0,throwT=0,throwL=0;
 const clock=()=>P&&P.ctx?P.ctx.currentTime:performance.now()/1000;
 const sec=()=>clock()-t0;
 function layout(){const w=cv.clientWidth||cv.parentNode.clientWidth,h=o.sizer?o.sizer(w):Math.round(w*.6);
  SC=w<480?3:4;SW=Math.ceil(w/SC);SH=Math.ceil(h/SC);cv.width=SW;cv.height=SH;cv.style.height=h+'px';x.imageSmoothingEnabled=false;
  LW=Math.min(44,Math.floor((SW-24)/4));L0=Math.floor((SW-LW*4)/2);MS=SH>=128?2:1;TOP=MS===2?52:34;HY=SH-24;MX=Math.floor(SW/2)}
 addEventListener('resize',layout);layout();
 /* levels: the bigger the job, the faster and denser. speed is in desk pixels per second, gap is the least time between two CVs */
 const LEVELS={junior:{song:'clarity',grid:4,speed:46,gap:.5,lane:.9,win:.15},senior:{song:'domingo',grid:2,speed:62,gap:.28,lane:.55,win:.13},director:{song:'papeleo',grid:1,speed:80,gap:.17,lane:.36,win:.11}};
 /* on a phone the thumbs need a little more room: Creative Director stays the hardest, but it can be finished */
 if(!demo&&matchMedia('(pointer: coarse)').matches)Object.assign(LEVELS.director,{speed:70,gap:.22,lane:.45,win:.13});
 function chart(level){const S=window.HMH_SONGS[level.song],s16=60/S.bpm/4,loops=Math.max(1,Math.round(34/(S.len*s16))),steps=S.len*loops,out=[];
  const pitches=[...new Set(Array.from({length:S.len},(_,i)=>S.lead(i)).filter(m=>m!=null))].sort((a,b)=>a-b);
  let last=-9,lastL=[-9,-9,-9,-9];
  for(let i=16;i<steps;i++){const m=S.lead(i%S.len);if(m==null||i%level.grid)continue;const t=i*s16;
   let l=Math.min(3,Math.floor(pitches.indexOf(m)*4/pitches.length));
   if(t-last<level.gap)continue;if(t-lastL[l]<level.lane){const alt=[l+1,l-1,l+2,l-2].find(k=>k>=0&&k<4&&t-lastL[k]>=level.lane);if(alt==null)continue;l=alt}
   out.push({t,l,g:false,p:-1,st:0,r:(Math.random()-.5)*.4});last=t;lastL[l]=t}
  [.15,.4,.65,.85].forEach((f,k)=>{const n=out[Math.floor(out.length*f)];if(n){n.g=true;n.p=k}});
  return{notes:out,steps,s16}}
 function start(lv){
  if(run)return;L=LEVELS[lv||'junior'];WIN=L.win;FALL=(HY-TOP)/L.speed;
  const c=chart(L);notes=c.notes;score=0;combo=0;best=0;hits=0;unlocked=new Set();upd();
  if(demo){P=null;t0=clock()+.5}else{P=P||window.HMH_Player();t0=P.play(L.song,{steps:c.steps,gain:muted?0:.8,lead:1.6})}
  endAt=c.steps*c.s16+.8;run=true}
 function stop(){run=false;paused=false;if(P)P.stop()}
 function pause(on){if(!run||demo)return;paused=on;if(P)on?P.pause():P.resume()}
 function chime(){if(P&&!muted)P.chime()}
 function mute(m){muted=m;if(P)P.gain(m?0:.8)}
 function setMood(m,ms){mood=m;moodT=performance.now()+ms}
 function hit(l){bump[l]=1;if(!run||paused)return;const now=sec();
  const n=notes.find(n=>!n.st&&n.l===l&&Math.abs(n.t-now)<WIN);
  if(!n){combo=0;upd();setMood('oops',400);fx.push({l,t:performance.now(),x:1});return}
  n.st=1;hits++;combo++;best=Math.max(best,combo);score+=(Math.abs(n.t-now)<.05?100:60)*(1+Math.floor(combo/10));
  fx.push({l,t:performance.now(),g:n.g});if(n.g){unlocked.add(n.p);if(!demo){card(n.p);chime()}setMood('happy',1200)}
  const c=(T.combos||[]).find(c=>c[0]===combo);if(c){!demo&&say(c[1]);setMood('happy',1000)}upd()}
 function upd(){if(demo)return;$('hh-sc').textContent=score;$('hh-cb').textContent=combo}
 let st,ct;function say(s){const e=$('hh-combo');e.textContent=s;e.classList.add('show');clearTimeout(st);st=setTimeout(()=>e.classList.remove('show'),1100)}
 function card(i){const p=T.projects[i],c=$('hh-card');c.href=p.u;c.querySelector('.px').replaceChildren(pixel(p.i,40));c.querySelector('b').textContent=T.unlocked+' '+p.n;c.querySelector('p').textContent=p.t;c.classList.add('show');clearTimeout(ct);ct=setTimeout(()=>c.classList.remove("show"),2200)}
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
  if(demo){const pL=Math.max(6,MX-80);px(INK,pL-1,5,22,22);px(R,pL,6,20,20);star(pL+10,16,W,2);
  const cX=Math.min(SW-14,MX+66);px(INK,cX-7,7,15,15);px(W,cX-6,8,13,13);px(INK,cX,10,1,5);px(INK,cX,14,4,1);
  if(SW>220){px(W,8,6,34,22);px('#CFEFFA',10,8,30,18);px(W,24,8,2,18);px(W,10,16,30,2);px(W,12+((Tm/120)%26|0),10,6,2)}}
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
 /* one animation loop at a time, even if the demo scrolls out and back in quickly */
 let rafP=0;const go=()=>{if(!rafP)rafP=requestAnimationFrame(()=>{rafP=0;frame()})};
 function frame(){if(!visible)return;const Tm=performance.now(),now=run?sec():0;scene(Tm);
  if(run){for(const n of notes){if(n.st)continue;const d=n.t-now;
    if(demo&&d<.012&&d>-WIN&&Math.random()<.94){hit(n.l);continue}
    if(d<-WIN){n.st=2;combo=0;upd();setMood('oops',350);fx.push({l:n.l,t:Tm,x:1});continue}if(d>FALL)continue;
    const k=1-d/FALL,ex=L0+n.l*LW+LW/2;if(!n.th){n.th=1;throwT=Tm;throwL=n.l}
    sheet(ex,TOP+2+(HY-TOP+2)*k,n.g,n.r*(1-k),.75+.25*Math.min(1,k*3))}
   fx=fx.filter(p=>Tm-p.t<450);
   for(const p of fx){const k=(Tm-p.t)/450,cx=L0+p.l*LW+LW/2;x.globalAlpha=1-k*k;if(p.x){const y=HY-10-k*6;for(let i=-4;i<=4;i++){px('#F12009',cx+i-1,y+i-1,3,3);px('#F12009',cx-i-1,y+i-1,3,3)}x.globalAlpha=1;continue}for(let i=0;i<8;i++){const a=i/8*6.28;px([R,B,M,GOLD][i%4],cx+Math.cos(a)*(4+k*16),HY+2+Math.sin(a)*(3+k*12)-k*6,2,2)}x.globalAlpha=1}
   if(now>endAt){if(demo){run=false;start('junior')}else{end();if(P)P.stop()}}}
  go()}
 function end(){run=false;const tot=notes.length,pc=Math.round(hits/tot*100),r=T.results;
  $('hh-et').textContent=pc>=90?r[0]:pc>=70?r[1]:pc>=40?r[2]:r[3];
  $('hh-es').textContent=T.summary(hits,tot,pc,best,score);
  /* the three numbers count up, unless the system asks for less motion */
  const nums=[['s1',hits,'/'+tot],['s2',best,''],['s3',score,'']],still=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();
  for(const [id,v,x] of nums){const el=$('hh-'+id);if(el)el.dataset.v=v+x}
  const tick=t=>{const k=still?1:Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);for(const [id,v,x] of nums){const el=$('hh-'+id);if(el)el.textContent=Math.round(v*e)+x}if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
  const got=$('hh-got');got.replaceChildren(...T.projects.map((p,i)=>{const a=document.createElement('a');a.href=p.u;a.target='_blank';a.rel='noopener';a.className=unlocked.has(i)?'on':'';a.title=p.n;if(!unlocked.has(i))a.setAttribute('aria-label',p.n+' ('+T.locked+')');
   const fr=document.createElement('span');fr.className='ph';const im=new Image();im.src=p.i;im.alt='';im.decoding='async';fr.append(im);const s=document.createElement('span');s.className='nm';s.textContent=p.n;a.append(fr,s);return a}));
  $('hh-end').hidden=false}
 // pause when the demo is off screen or the tab is hidden
 if(demo&&'IntersectionObserver'in window)new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!visible){visible=true;go()}visible=v},{rootMargin:'100px'}).observe(cv);
  if(demo){start('junior');go()}else{(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>go())}
 return{start,hit,layout,stop,mute,pause,get run(){return run},get paused(){return paused}};
}
window.HMH={mount};
})();
