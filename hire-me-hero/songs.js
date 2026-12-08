/* Hire Me Hero · songs. Original music by Mariana Ortega (JNPR Club), 2026.
   Every song is written as notes in code and played by the browser; no samples, no third-party audio.
   Each song: title, composer, bpm, len (16th steps per loop), lead(i) = MIDI note on that 16th or null,
   and play(i, at, out) that schedules everything sounding on that 16th. The game builds its CVs from lead(). */
(()=>{
const hz=m=>440*Math.pow(2,(m-69)/12);
function Engine(A,dest){
 const g=A.createGain();g.gain.value=.8;g.connect(dest);
 const len=Math.floor(A.sampleRate*1.6),b=A.createBuffer(2,len,A.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 const rev=A.createConvolver();rev.buffer=b;const rg=A.createGain();rg.gain.value=.35;rev.connect(rg).connect(g);
 const dl=A.createDelay(2),fb=A.createGain(),dg=A.createGain();dl.delayTime.value=.39;fb.gain.value=.45;dg.gain.value=.7;dl.connect(fb).connect(dl);dl.connect(dg).connect(g);dg.connect(rev);
 const NB={};for(const d of[.04,.06,.12,.18]){const nb=A.createBuffer(1,Math.ceil(A.sampleRate*d),A.sampleRate),x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);NB[d]=nb}
 const CURVE=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;CURVE[i]=13*x/(1+12*Math.abs(x))}
 const E={out:g,dl,
  voice(m,at,d,{type='triangle',g:gn=.1,a=.01,wet=0,det=0,glide=null,dist=0,cut=0,echo=0,vib=0}={}){const o=A.createOscillator(),v=A.createGain();o.type=type;o.frequency.setValueAtTime(hz(glide??m),at);if(glide!=null)o.frequency.exponentialRampToValueAtTime(hz(m),at+.06);o.detune.value=det;
   let n=o;if(dist){const ws=A.createWaveShaper();ws.curve=CURVE;n.connect(ws);n=ws}if(cut){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;n.connect(f);n=f}
   v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+a);v.gain.exponentialRampToValueAtTime(.0001,at+d);n.connect(v);v.connect(g);if(wet){const w=A.createGain();w.gain.value=wet;v.connect(w).connect(rev)}if(echo){const w=A.createGain();w.gain.value=echo;v.connect(w).connect(dl)}if(vib){const l=A.createOscillator(),lg=A.createGain();l.frequency.value=5;lg.gain.value=vib;l.connect(lg).connect(o.detune);l.start(at);l.stop(at+d+.05)}o.start(at);o.stop(at+d+.05)},
  noise(at,d,{g:gn=.2,hp=0,bp=0,q=1}={}){const s=A.createBufferSource();s.buffer=NB[d];let n=s;if(hp){const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=hp;n.connect(f);n=f}if(bp){const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=bp;f.Q.value=q;n.connect(f);n=f}const v=A.createGain();v.gain.value=gn;n.connect(v).connect(g);s.start(at)},
  kick(at,gn=.9,low=45){const o=A.createOscillator(),v=A.createGain();o.frequency.setValueAtTime(140,at);o.frequency.exponentialRampToValueAtTime(low,at+.12);v.gain.setValueAtTime(gn,at);v.gain.exponentialRampToValueAtTime(.001,at+.3);o.connect(v).connect(g);o.start(at);o.stop(at+.35)},
  snare(at,gn=.35){E.noise(at,.18,{g:gn,bp:1800,q:.7});E.voice(50,at,.1,{g:.12})},
  clap(at,gn=.4){E.noise(at,.12,{g:gn*.6,bp:1300,q:1.2});E.noise(at+.012,.12,{g:gn*.6,bp:1300,q:1.2});E.noise(at+.024,.12,{g:gn,bp:1300,q:1.2})},
  hat(at,gn=.08){E.noise(at,.04,{g:gn,hp:8000})},
  shaker(at,gn=.05){E.noise(at,.06,{g:gn,hp:5000})},
  tamb(at,gn=.06){E.noise(at,.06,{g:gn,bp:9000,q:2})}};
 return E}
// helper: a melody written in 8ths (one array per bar) becomes a 16th-step lookup
const from8=bars=>{const L=[];bars.forEach(b=>b.forEach(m=>{L.push(m);L.push(null)}));return i=>L[i%L.length]};
const from16=bars=>{const L=bars.flat();return i=>L[i%L.length]};

const SONGS={
 /* JNPR Club: the start screen theme */
 jnpr:{title:'JNPR Club',by:'Mariana Ortega',bpm:112,len:128,lead:()=>null,
  play(i,at,E){if(i%2)return;const s=i/2,e=60/112/2,MEL=[0,2,4,7,4,2,0,null,0,2,4,9,7,4,2,4,5,4,2,0,2,4,7,4,9,7,4,2,0,2,null,0],SC=[0,2,4,5,7,9,11,12,14,16],BASS=[0,0,5,5,3,3,4,4],m=MEL[s%32];
   if(s%2==0)E.kick(at,.4,40);else E.hat(at,.06);if(s%8==0)E.voice(45+[0,2,4,5,7,9,11][BASS[(s/8)%8]],at,e*7,{g:.14});if(m!=null)E.voice(69+SC[m]-12,at,e*.9,{type:'square',g:.035})}},
 /* Clarity (Junior): for Pia. Bright and light pop, played as a clean 8-bit band:
    a crisp arpeggio, a bouncy bass, a sung lead in a mid (alto) register built on repeated offbeat notes that land on a long one, and a chorus in two voices. Starts with the arpeggio alone. */
 clarity:{title:'Clarity',by:'Mariana Ortega',bpm:116,len:256,level:'junior',
  lead:from8([[null,68,68,null,68,null,71,null],[71,null,null,null,68,null,66,null],[null,68,68,null,68,null,73,null],[71,null,null,null,null,null,null,null],
              [null,76,76,null,75,null,73,null],[71,null,null,null,68,null,null,null],[null,68,68,null,71,null,73,null],[69,null,null,null,null,null,null,null],
              [null,71,71,null,71,null,73,null],[75,null,null,null,null,null,73,71],[null,71,71,null,71,null,73,null],[71,null,null,null,null,null,null,null],
              [null,73,73,null,73,null,75,null],[76,null,null,null,75,null,73,null],[71,null,69,null,68,null,null,null],[66,null,null,null,null,null,null,null]]),
  play(i,at,E,abs=i){const intro=abs<32,q=60/116,s16=q/4,bar=(i>>4)%16,k=i%16,cho=bar>=8,
   C=[[64,68,71],[63,66,71],[64,68,71],[63,66,71],[64,68,71],[63,66,71],[61,64,68],[61,64,69],[63,66,71],[64,68,73],[64,69,73],[63,66,71],[64,68,73],[63,66,71],[64,69,73],[63,66,71]][bar],
   RT=[40,35,40,35,40,35,37,33,35,37,33,35,37,35,33,35][bar];
   // crisp 8-bit arpeggio in sixteenths, short notes with a light echo
   E.voice(C[[0,1,2,1][k%4]]+12+(k%8>=4?12:0),at,s16*.6,{type:'square',g:.022,a:.002,echo:.25,cut:4000});
   const m=this.lead(i);
   if(intro){if(m!=null)E.voice(m,at,q*.8,{type:'square',g:.045,a:.01,vib:8,cut:3500,echo:.12});return}
   // bouncy bass in eighths, octave on the offbeat
   if(k%2==0)E.voice(RT+(k%4==2?12:0),at,s16*1.6,{type:'triangle',g:.3});
   // 8-bit drums: kick on 1 and 3, noise snare on 2 and 4, hats on the eighths
   if(k%8==0)E.kick(at,.55,44);if(k%8==4)E.noise(at,.12,{g:.18,bp:2000,q:.6});if(k%2==0)E.hat(at,.03);
   // the sung lead: a clean square with a little vibrato; in the chorus a second voice a third below
   if(m!=null){const L=cho?q*1.5:q*.8;E.voice(m,at,L,{type:'square',g:.045,a:.01,vib:8,cut:3500,echo:.12});
    if(cho){const SC=[4,6,8,9,11,1,3];let x=m,c=0;while(c<2){x--;if(SC.includes(x%12))c++}E.voice(x,at,L,{type:'square',g:.025,a:.01,vib:8,cut:3000})}}}},
 /* Domingo (Senior): a laid-back groove, a pentatonic call sung twice and a group answer. Groove: hits on 1, the a of 1, 2, 3 and 4. It opens with bass and piano for two bars, then the drums come in; claps on 2 and 4, electric piano chops. */
 domingo:{title:'Domingo',by:'Mariana Ortega',bpm:98.5,len:128,level:'senior',
  lead:from8([[76,null,76,74,null,72,null,69],[72,null,null,69,null,67,null,null],[76,null,79,null,76,74,null,72],[72,null,69,null,67,null,null,null],
              [79,null,79,76,null,74,null,76],[74,null,null,72,null,69,null,null],[76,null,74,null,72,null,69,null],[69,null,null,null,64,null,null,null]]),
  harm:from8([[null,null,null,null,null,null,null,null],[69,null,null,67,null,64,null,null],[null,null,null,null,null,null,null,null],[69,null,67,null,64,null,null,null],
              [null,null,null,null,null,null,null,null],[72,null,null,69,null,67,null,null],[null,null,null,null,null,null,null,null],[64,null,null,null,60,null,null,null]]),
  play(i,at,E,abs=i){const V=(m,t,d,o={})=>E.voice(m-4,t,d,o.glide!=null?{...o,glide:o.glide-4}:o),intro=abs<32,q=60/98.5,s16=q/4,bar=(i>>4)%8,k=i%16,C=[[57,60,64,67],[57,62,65,69],[55,59,62,67],[55,59,64,67]][bar%4],RT=[45,38,43,40][bar%4];
   // the groove: hits on 1, the "a" of 1, 2, 3 and 4, and air in between
   const HIT=[0,3,4,8,12].includes(k);
   // bass: low root on 1, 3 and the pickup, the octave on 2 and 4
   const BW={0:RT,3:RT-2,4:RT+12,8:RT,12:RT+12};if(BW[k]!=null)V(BW[k],at,s16*(k==3?.9:k==0||k==8?2.6:1.4),{type:'triangle',g:intro?.38:.32,cut:intro?1300:900});
   // electric piano chops on the same hits
   if(HIT)C.forEach((n,j)=>{V(n+12,at+j*.006,s16*1.3,{type:'sine',g:.03,wet:.3,det:5});V(n+24,at+j*.006,s16*.6,{type:'triangle',g:.006,det:-5})});
   const m=this.lead(i),h=this.harm(i);
   if(intro){if(m!=null)V(m,at,q*.75,{type:'triangle',g:.06,a:.02,wet:.4,cut:2600});return}
   // drums: kick on 1 and 3 with a soft pickup, claps on 2 and 4, hats on the beat and a light one between
   if(k==0||k==8)E.kick(at,.6,44);if(k==3)E.kick(at,.25,44);if(k==4||k==12)E.clap(at,.3);if(k%4==0)E.hat(at,.05);else if(k%2==0)E.hat(at,.02);
   if(m!=null)V(m,at,q*.75,{type:'triangle',g:.06,a:.02,wet:.4,cut:2600});
   if(h!=null)V(h,at,q*.75,{type:'triangle',g:.04,a:.02,wet:.4,cut:2200})}},
 /* Papeleo (Creative Director): dark and minor. Opens with only shouts and claps for two bars, then the distorted bass slams in; a chanted lead on few notes, hard dembow, sharp cuts and a jazzy piano breath */
 papeleo:{title:'Papeleo',by:'Mariana Ortega',bpm:100,vol:.6,len:128,level:'director',
  lead:from16([[76,null,76,76,null,null,78,null,76,null,76,76,null,null,79,null],[76,null,76,76,null,null,71,null,71,null,76,null,null,null,null,null],
               [78,null,78,78,null,null,79,null,78,null,null,76,null,76,71,null],[76,null,76,null,79,null,78,null,76,null,71,null,76,null,null,null],
               [null,null,null,null,79,null,null,null,78,null,null,null,76,null,null,null],[76,null,null,null,78,null,null,null,79,null,null,null,71,74,76,78],
               [79,null,79,79,null,null,78,null,76,null,76,78,null,null,null,null],[76,null,76,71,null,null,76,null,71,null,76,null,null,null,null,null]]),
  play(i,at,E,abs=i){const V=(m,t,d,o={})=>E.voice(m-4,t,d,o.glide!=null?{...o,glide:o.glide-4}:o),intro=abs<32,q=60/100,s16=q/4,bar=(i>>4)%8,k=i%16,BASS=[40,40,36,43];const brk=bar==4||bar==5,m=this.lead(i);
   // the crew shout: a gang of five rough voices with an open "o" vowel, loud and up front, answering the beat
   const SH=brk?{}:bar%2==0?{0:[71,.14],3:[71,.1],6:[74,.26]}:bar==3?{8:[69,.1],10:[71,.1],12:[74,.3]}:{};const sh=SH[k];
   if(sh){for(let v=0;v<5;v++)V(sh[0]+(v==4?-12:0),at+v*.009,sh[1],{type:'square',g:.022,a:.015,dist:1,cut:1500,det:(v-2)*3,wet:.25});E.noise(at,.12,{g:.07,bp:700,q:4});E.noise(at+.01,.12,{g:.05,bp:1150,q:5})}
   // it opens with no bass: only the shouts, claps and the lead for two bars
   if(intro){if(k==4||k==12)E.clap(at,.18);if(m!=null)V(m,at,s16*2.6,{type:'square',g:.045,cut:2600,wet:.25});return}
   // the jazz breath: dissonant piano clusters and a quick run, then a rising growl back in
   if(brk){if(k%2==1)E.hat(at,.025);const CL=bar==4?[[52,55,59,62,66],[48,52,55,59,64]]:[[57,60,64,67,71],[47,51,54,57,60]];
    if(k==0||k==8)CL[k/8].forEach((n,j)=>V(n,at+j*.014,q*1.6,{type:'triangle',g:.055,wet:.5}));
    if(bar==4&&k>=10)V([83,81,78,76,74,71][k-10],at,s16*.9,{type:'triangle',g:.03,wet:.4});
    if(bar==5&&k>=12)V([40,47,52,55][k-12],at,s16,{type:'sawtooth',g:.08,dist:1,cut:500+(k-12)*600});
    if(m!=null)V(m,at,s16*1.5,{type:'square',g:.04,cut:2600});return}
   // sudden cuts: total silence for a beat, like the track stops to breathe
   if((bar==1||bar==6)&&k>=12){if(k==12)V(64,at,s16*1.2,{type:'square',g:.045,cut:1600});return}
   if(bar==7&&k>=12){if(k==12)V(52,at,q,{type:'sawtooth',g:.09,cut:500});return}
   // hard dembow
   if(k%4==0)E.kick(at,.7,36);if([3,6,11,14].includes(k))E.clap(at,.2);if(k%2==1)E.hat(at,.05);if(k==7||k==15)E.hat(at,.03);
   // heavy distorted 808 that slides
   if([0,3,6,8,11,14].includes(k))V(BASS[bar%4],at,s16*(k==8?3:1.8),{type:'sawtooth',g:.12,dist:1,cut:650});
   if(k==0)V(BASS[bar%4]-12,at,q*.9,{type:'sine',g:.3});
   if(m!=null)V(m,at,s16*2.6,{type:'square',g:.04,a:.015,cut:2400,wet:.3})}}
};
/* lookahead player: prepares only the next 120 ms, so it starts at once and never stalls.
   Pausing suspends the audio clock, so the game (which reads this clock) pauses with it. */
function Player(){let A=null,E=null,timer=null,loopName=null,vol=1;
 const P={get ctx(){return A},
  play(name,{steps=Infinity,gain=.8,lead=.05}={}){P.stop();A=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});A.resume();const S=SONGS[name];vol=S.vol||1;E=Engine(A,A.destination);E.out.gain.value=gain*vol;
   const s16=60/S.bpm/4;E.dl.delayTime.value=s16*3;let i=0,t=A.currentTime+lead;const t0=t;
   const tick=()=>{if(!A)return;while(t<A.currentTime+.12&&i<steps){S.play(i%S.len,t,E,i);i++;t+=s16}if(i>=steps)clearInterval(timer)};tick();timer=setInterval(tick,25);return t0},
  stop(){clearInterval(timer);timer=null;if(A){A.close();A=null;E=null}},
  pause(){if(A)A.suspend()},resume(){if(A)A.resume()},
  gain(v){if(E)E.out.gain.setTargetAtTime(v*vol,A.currentTime,.05)},
  chime(){if(E){const t=A.currentTime;[84,88,91,96].forEach((m,i)=>E.voice(m,t+i*.06,.3,{g:.06,wet:.5}))}}};
 return P}
window.HMH_SONGS=SONGS;window.HMH_Player=Player;
})();
