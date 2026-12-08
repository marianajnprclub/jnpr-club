/* Hire Me Hero · songs. Original music by Mariana Ortega (JNPR Club), 2026.
   Every song is written as notes in code and played by the browser; no samples, no third-party audio.
   Each song: title, composer, bpm, len (16th steps per loop), lead(i) = MIDI note on that 16th or null,
   and play(i, at, out) that schedules everything sounding on that 16th. The game builds its CVs from lead(). */
(()=>{
const hz=m=>440*Math.pow(2,(m-69)/12);
function Engine(A,dest,tape=0){
 const g=A.createGain();g.gain.value=.8;const cp=A.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=3;cp.attack.value=.01;cp.release.value=.2;const sh=A.createBiquadFilter();sh.type='highshelf';sh.frequency.value=6000;sh.gain.value=-4;if(tape){const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=tape;lp.Q.value=.5;g.connect(cp).connect(lp).connect(sh).connect(dest)}else g.connect(cp).connect(sh).connect(dest);
 const len=Math.floor(A.sampleRate*.9),b=A.createBuffer(2,len,A.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 const rev=A.createConvolver();rev.buffer=b;const rg=A.createGain();rg.gain.value=.35;rev.connect(rg).connect(g);
 const dl=A.createDelay(2),fb=A.createGain(),dg=A.createGain();dl.delayTime.value=.39;fb.gain.value=.45;dg.gain.value=.7;dl.connect(fb).connect(dl);dl.connect(dg).connect(g);dg.connect(rev);
 const NB={};for(const d of[.04,.06,.12,.18]){const nb=A.createBuffer(1,Math.ceil(A.sampleRate*d),A.sampleRate),x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);NB[d]=nb}

 const E={out:g,dl,
  voice(m,at,d,{type='triangle',g:gn=.1,a=.01,wet=0,det=0,glide=null,cut=0,echo=0}={}){const o=A.createOscillator(),v=A.createGain();o.type=type;o.frequency.setValueAtTime(hz(glide??m),at);if(glide!=null)o.frequency.exponentialRampToValueAtTime(hz(m),at+.06);o.detune.value=det;
   let n=o;if(cut){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;n.connect(f);n=f}
   v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+a);v.gain.exponentialRampToValueAtTime(.0001,at+d);n.connect(v);v.connect(g);if(wet){const w=A.createGain();w.gain.value=wet;v.connect(w).connect(rev)}if(echo){const w=A.createGain();w.gain.value=echo;v.connect(w).connect(dl)}o.onended=()=>v.disconnect();o.start(at);o.stop(at+d+.05)},
  noise(at,d,{g:gn=.2,hp=0,bp=0,q=1}={}){const s=A.createBufferSource();s.buffer=NB[d];let n=s;if(hp){const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=hp;n.connect(f);n=f}if(bp){const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=bp;f.Q.value=q;n.connect(f);n=f}const v=A.createGain();v.gain.value=gn;n.connect(v).connect(g);s.start(at)},
  lead(m,at,d,{g:gn=.05,wet=.3,echo=.12}={}){E.voice(m,at,d,{type:'sawtooth',g:gn*.9,a:.04,cut:1500,wet,echo,det:-4});E.voice(m,at,d,{type:'sawtooth',g:gn*.6,a:.05,cut:1500,wet,det:4});E.voice(m-12,at,d,{type:'sine',g:gn*.5,a:.04})},
  pad(ns,at,d,gn=.012){ns.forEach((m,j)=>E.voice(m,at,d,{type:'sine',g:gn,a:.4,wet:.8,det:j%2?5:-5}))},
  kick(at,gn=.9,low=45){const o=A.createOscillator(),v=A.createGain();o.frequency.setValueAtTime(140,at);o.frequency.exponentialRampToValueAtTime(low,at+.12);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+.004);v.gain.exponentialRampToValueAtTime(.001,at+.3);o.connect(v).connect(g);o.start(at);o.stop(at+.35)},
  snare(at,gn=.35){E.noise(at,.18,{g:gn,bp:1800,q:.7});E.voice(50,at,.1,{g:.12})},
  clap(at,gn=.4){E.noise(at,.12,{g:gn*.6,bp:1300,q:1.2});E.noise(at+.012,.12,{g:gn*.6,bp:1300,q:1.2});E.noise(at+.024,.12,{g:gn,bp:1300,q:1.2})},
  hat(at,gn=.08){E.noise(at,.04,{g:gn,hp:8000})},
  shaker(at,gn=.05){E.noise(at,.06,{g:gn,hp:5000})}};
 return E}
// helper: a melody written in 8ths (one array per bar) becomes a 16th-step lookup
const from8=bars=>{const L=[];bars.forEach(b=>b.forEach(m=>{L.push(m);L.push(null)}));return i=>L[i%L.length]};
const from16=bars=>{const L=bars.flat();return i=>L[i%L.length]};

const SONGS={
 /* JNPR Club: the start screen theme */
 jnpr:{title:'JNPR Club',by:'Mariana Ortega',bpm:112,len:128,lead:()=>null,
  play(i,at,E){if(i%2)return;const s=i/2,e=60/112/2,MEL=[0,2,4,7,4,2,0,null,0,2,4,9,7,4,2,4,5,4,2,0,2,4,7,4,9,7,4,2,0,2,null,0],SC=[0,2,4,5,7,9,11,12,14,16],BASS=[0,0,5,5,3,3,4,4],m=MEL[s%32];
   if(s%2==0)E.kick(at,.4,40);else E.hat(at,.06);if(s%8==0)E.voice(45+[0,2,4,5,7,9,11][BASS[(s/8)%8]],at,e*7,{g:.14});if(m!=null)E.voice(69+SC[m]-12,at,e*.9,{type:'square',g:.035})}},
 /* Clarity (Junior): for Pia. Bright late-80s pop in E major: it opens straight on a glassy bell arpeggio and a soft pad; bass, a big 80s snare and a soft flute-like lead come in on bar 3. Own instruments, original melody. */
 clarity:{title:'Clarity',by:'Mariana Ortega',bpm:115,len:256,level:'junior',
  lead:from8([[null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null],[71,null,76,null,76,null,78,80],[78,null,null,null,75,null,71,null],
              [71,null,76,null,76,null,78,80],[83,null,null,null,80,null,78,null],[76,null,null,78,80,null,78,76],[73,null,null,null,null,null,null,null],
              [76,null,76,null,78,null,80,null],[78,null,null,null,null,null,75,null],[76,null,80,null,83,null,80,null],[80,null,null,78,null,76,null,null],
              [76,null,78,null,80,null,81,null],[83,null,null,null,80,null,78,null],[80,null,null,78,null,76,null,null],[76,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/115,s16=q/4,bar=(i>>4)%16,k=i%16,full=bar>=2,cho=bar>=8,
   EM=[64,68,71],B=[63,66,71],CS=[61,64,68],A=[61,64,69],
   C=[EM,B,EM,B,EM,B,CS,A,A,B,EM,CS,A,B,EM,EM][bar],RT=[40,47,40,47,40,47,49,45,45,47,40,49,45,47,40,40][bar];
   // glassy bell arpeggio in sixteenths, from the very first beat
   E.voice(C[[0,1,2,1][k%4]]+12+(k%8>3?12:0),at,s16*1.5,{type:'sine',g:.03,a:.002,wet:.5,echo:.2});
   // soft pad on every bar
   if(k==0)E.pad(C,at,4*q-.1,.012);
   if(!full)return;
   // bass in eighths
   if(k%2==0)E.voice(RT,at,s16*1.5,{type:'triangle',g:.26,cut:750});
   // 80s drums: kick on 1 and 3, a big snare on 2 and 4, shaker on the offbeats
   if(k==0||k==8)E.kick(at,.55,44);if(k==4||k==12){E.snare(at,.26);E.noise(at,.18,{g:.05,hp:2500})}if(k%4==2)E.shaker(at,.03);
   // soft flute-like lead
   const m=this.lead(i);if(m!=null)E.voice(m,at,q*(cho?1.2:.85),{type:'sine',g:.07,a:.03,wet:.45,echo:.1})}},
 /* Morning Cafecito (Senior): a slinky afro-boogie in A minor at 98 bpm, like a slow morning walk: popping synth bass, soft four-on-the-floor, claps, offbeat keys, a moody pad and a sung call; the answer comes back in two voices. Original melody. */
 domingo:{title:'Morning Cafecito',by:'Mariana Ortega',bpm:98,len:128,level:'senior',
  lead:from8([[null,null,76,null,74,null,72,null],[69,null,null,null,72,null,74,null],[77,null,76,null,74,null,null,null],[72,null,74,null,null,null,null,null],
              [null,null,79,null,76,null,74,null],[76,null,null,72,null,69,null,null],[72,null,74,null,76,null,77,null],[74,null,null,null,null,null,null,null]]),
  play(i,at,E,abs=i){const intro=abs<32,q=60/98,s16=q/4,bar=(i>>4)%8,k=i%16,ans=bar>=4,
   AM=[57,60,64,67],DM=[57,60,62,65],F=[57,60,64,65],G=[55,59,62,65],
   C=[AM,AM,DM,DM,AM,AM,F,G][bar],RT=[45,45,38,38,45,45,41,43][bar],m=this.lead(i);
   // moody pad on every bar
   if(k==0)E.pad(C,at,4*q-.1,.014);
   if(intro){if(k%4==2)E.noise(at,.12,{g:.03,hp:7000});if(m!=null)E.lead(m-12,at,q*.8,{g:.045,wet:.45,echo:.2});return}
   // popping boogie bass: root, octave pops and a flat-seven pickup
   const BB={0:RT,3:RT+12,6:RT,8:RT,10:RT+12,11:RT+10,14:RT+7};if(BB[k]!=null)E.voice(BB[k],at,s16*(k==0||k==8?1.8:1.1),{type:'triangle',g:.3,cut:900});
   // keys: soft offbeat stabs
   if(k==2||k==7||k==10)C.forEach((n,j)=>E.voice(n,at+j*.006,s16*1.4,{type:'sine',g:.03,a:.004,wet:.3}));
   // drums: soft kick on every beat, claps on 2 and 4, open hat on the offbeats, closed hats and shaker in sixteenths
   if(k%4==0)E.kick(at,.45,46);if(k==4||k==12)E.clap(at,.22);if(k%4==2)E.noise(at,.12,{g:.04,hp:7000});else E.hat(at,.02);if(k%2==1)E.shaker(at,.018);
   // sung call; the answer comes back with a second voice a third below
   if(m!=null){E.lead(m-12,at,q*.8,{g:.05,wet:.4,echo:.15});
    if(ans){const SC=[9,11,0,2,4,5,7];let x=m,c=0;while(c<2){x--;if(SC.includes(x%12))c++}E.voice(x-12,at,q*.8,{type:'sawtooth',g:.022,a:.04,cut:1500,wet:.35})}}}},
 /* Papeleo (Creative Director): hard neo-reggaeton at 102 bpm in E minor. It hits from the first beat: kick, a broken square-wave piano chord and a hard bass. Dembow with snare and rim, a short chant-like lead, and a break where the drums drop and a piano runs. Own instruments, original melody. */
 papeleo:{title:'Papeleo',by:'Mariana Ortega',bpm:102,len:128,level:'director',
  lead:from16([[76,null,76,null,null,74,null,71,null,null,74,null,76,null,null,null],[76,null,76,null,null,74,null,71,null,null,67,null,null,null,null,null],
               [71,null,71,null,null,74,null,76,null,null,79,null,76,null,74,null],[76,null,null,null,74,null,71,null,69,null,67,null,null,null,null,null],
               [null,null,null,null,76,null,null,null,74,null,null,null,71,null,null,null],[67,null,null,null,69,null,null,null,71,null,null,null,74,null,76,null],
               [76,null,76,null,null,74,null,71,null,null,74,null,76,null,79,null],[76,null,74,null,71,null,null,null,null,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/102,s16=q/4,bar=(i>>4)%8,k=i%16,brk=bar==4||bar==5,
   CH=[[64,67,71],[64,67,71],[60,64,67],[62,66,69]][bar%4],RT=[40,40,36,38][bar%4],m=this.lead(i);
   if(brk){
    // the break: drums out, a piano runs in eighths over the chord, then a snare roll brings it back
    if(k%2==0)E.voice(CH[(k/2)%3]+12+(k>7?12:0),at,s16*1.8,{type:'triangle',g:.04,a:.002,wet:.4});
    if(bar==5&&k>=8&&k%2==0)E.snare(at,.08+(k-8)*.025);
    if(m!=null)E.voice(m,at,s16*2,{type:'square',g:.03,a:.005,cut:1800,wet:.2});return}
   // dembow: kick on every beat, snare and rim on the 3-3-2, hats in eighths
   if(k%4==0)E.kick(at,.85,36);if([3,6,11,14].includes(k)){E.snare(at,.2);E.noise(at,.04,{g:.07,bp:3200,q:3})}if(k%2==0)E.hat(at,.035);
   // hard bass on the dembow hits
   if([0,3,6,8,11,14].includes(k))E.voice(RT,at,s16*(k==8?2.6:1.6),{type:'square',g:.07,cut:600});
   // broken piano: a square-wave chord punching on 1 and the "and" of 2, every other bar
   if(bar%2==0&&(k==0||k==6))CH.forEach((x,j)=>E.voice(x,at+j*.004,s16*2,{type:'square',g:.022,a:.002,cut:2400}));
   // short chant-like lead
   if(m!=null)E.voice(m,at,s16*1.6,{type:'square',g:.04,a:.004,cut:2000,wet:.2})}}
};
/* lookahead player: prepares only the next 200 ms and skips steps that are already late, so a slow phone never piles up notes.
   Pausing suspends the audio clock, so the game (which reads this clock) pauses with it. */
function Player(){let A=null,E=null,timer=null,loopName=null,vol=1;
 const P={get ctx(){return A},
  play(name,{steps=Infinity,gain=.8,lead=.05}={}){P.stop();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}A=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});A.resume();const S=SONGS[name];vol=S.vol||1;const C=A.createDynamicsCompressor();C.threshold.value=-24;C.knee.value=6;C.ratio.value=8;C.attack.value=.003;C.release.value=.2;const M=A.createGain();M.gain.value=1.6;C.connect(M);M.connect(A.destination);E=Engine(A,C,S.tape||0);E.out.gain.value=gain*vol;P._lv=gain*vol;P._p=false;
   const s16=60/S.bpm/4;E.dl.delayTime.value=s16*3;let i=0,t=A.currentTime+lead;const t0=t;
   const tick=()=>{if(!A)return;const now=A.currentTime;while(t<now+.2&&i<steps){if(t>=now)S.play(i%S.len,t,E,i);i++;t+=s16}if(i>=steps)clearInterval(timer)};tick();timer=setInterval(tick,25);return t0},
  stop(){clearInterval(timer);timer=null;clearTimeout(P._pt);P._p=false;if(A){const a=A;try{E.out.gain.setTargetAtTime(0,a.currentTime,.015)}catch(e){}setTimeout(()=>a.close(),80);A=null;E=null}},
  // soft pause: fade out, then freeze the clock; on resume, unfreeze and fade back to the chosen level (no click). P._lv is the level the player chose; P._p says paused.
  pause(){if(!A||P._p)return;P._p=true;const a=A,g=E.out.gain,t=a.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.08);clearTimeout(P._pt);P._pt=setTimeout(()=>{if(A===a&&P._p)a.suspend()},100)},
  resume(){if(!A||!P._p)return;P._p=false;const a=A,g=E.out.gain;clearTimeout(P._pt);a.resume().then(()=>{if(A!==a||P._p)return;const t=a.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(P._lv,t+.15)})},
  gain(v){P._lv=v*vol;if(!E||P._p)return;const t=A.currentTime,g=E.out.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.setTargetAtTime(P._lv,t,.05)},
  chime(){if(E){const t=A.currentTime;[84,88,91,96].forEach((m,i)=>E.voice(m,t+i*.06,.3,{g:.06,wet:.5}))}}};
 return P}
window.HMH_SONGS=SONGS;window.HMH_Player=Player;
})();
