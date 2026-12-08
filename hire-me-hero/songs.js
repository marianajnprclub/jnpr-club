/* Hire Me Hero · songs. Original music by Mariana Ortega (JNPR Club), 2026.
   Every song is written as notes in code and played by the browser; no samples, no third-party audio.
   Each song: title, composer, bpm, len (16th steps per loop), lead(i) = MIDI note on that 16th or null,
   and play(i, at, out) that schedules everything sounding on that 16th. The game builds its CVs from lead(). */
(()=>{
const hz=m=>440*Math.pow(2,(m-69)/12);
function Engine(A,dest,tape=0){
 const g=A.createGain();g.gain.value=.8;const cp=A.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=3;cp.attack.value=.01;cp.release.value=.2;const sh=A.createBiquadFilter();sh.type='highshelf';sh.frequency.value=6000;sh.gain.value=-4;if(tape){const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=tape;lp.Q.value=.5;g.connect(cp).connect(lp).connect(sh).connect(dest)}else g.connect(cp).connect(sh).connect(dest);
 const len=Math.floor(A.sampleRate*1.6),b=A.createBuffer(2,len,A.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 const rev=A.createConvolver();rev.buffer=b;const rg=A.createGain();rg.gain.value=.35;rev.connect(rg).connect(g);
 const dl=A.createDelay(2),fb=A.createGain(),dg=A.createGain();dl.delayTime.value=.39;fb.gain.value=.45;dg.gain.value=.7;dl.connect(fb).connect(dl);dl.connect(dg).connect(g);dg.connect(rev);
 const NB={};for(const d of[.04,.06,.12,.18]){const nb=A.createBuffer(1,Math.ceil(A.sampleRate*d),A.sampleRate),x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);NB[d]=nb}
 const CURVE=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;CURVE[i]=13*x/(1+12*Math.abs(x))}
 const E={out:g,dl,
  voice(m,at,d,{type='triangle',g:gn=.1,a=.01,wet=0,det=0,glide=null,dist=0,cut=0,echo=0,vib=0}={}){const o=A.createOscillator(),v=A.createGain();o.type=type;o.frequency.setValueAtTime(hz(glide??m),at);if(glide!=null)o.frequency.exponentialRampToValueAtTime(hz(m),at+.06);o.detune.value=det;
   let n=o;if(dist){const ws=A.createWaveShaper();ws.curve=CURVE;ws.oversample='4x';n.connect(ws);n=ws}if(cut){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;n.connect(f);n=f}
   v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+a);v.gain.exponentialRampToValueAtTime(.0001,at+d);n.connect(v);v.connect(g);if(wet){const w=A.createGain();w.gain.value=wet;v.connect(w).connect(rev)}if(echo){const w=A.createGain();w.gain.value=echo;v.connect(w).connect(dl)}if(vib){const l=A.createOscillator(),lg=A.createGain();l.frequency.value=5;lg.gain.value=vib;l.connect(lg).connect(o.detune);l.start(at);l.stop(at+d+.05)}o.start(at);o.stop(at+d+.05)},
  noise(at,d,{g:gn=.2,hp=0,bp=0,q=1}={}){const s=A.createBufferSource();s.buffer=NB[d];let n=s;if(hp){const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=hp;n.connect(f);n=f}if(bp){const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=bp;f.Q.value=q;n.connect(f);n=f}const v=A.createGain();v.gain.value=gn;n.connect(v).connect(g);s.start(at)},
  lead(m,at,d,{g:gn=.05,wet=.3,echo=.12,vib=8}={}){E.voice(m,at,d,{type:'sawtooth',g:gn*.9,a:.04,vib,cut:1500,wet,echo,det:-4});E.voice(m,at,d,{type:'sawtooth',g:gn*.6,a:.05,vib,cut:1500,wet,det:4});E.voice(m-12,at,d,{type:'sine',g:gn*.5,a:.04})},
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
 /* Clarity (Junior): for Pia. Warm 70s rock with a female lead and a soft tape tone: overdriven guitar, jangly clean guitar, organ, bass in eighths and a straight rock beat;
    a verse that climbs and falls back like a story, and a chorus that jumps up to long held notes, in two voices. Starts with the lead over organ and clean guitar. */
 clarity:{title:'Clarity',by:'Mariana Ortega',bpm:116,len:256,tape:4200,level:'junior',
  lead:from8([[76,null,76,78,80,null,78,76],[75,null,null,null,71,null,null,null],[76,null,76,78,80,null,83,null],[80,null,78,null,null,null,null,null],
              [76,null,76,78,80,null,78,76],[75,null,null,null,78,null,75,null],[73,null,76,null,80,null,78,null],[76,null,null,null,null,null,null,null],
              [null,null,78,null,83,null,null,null],[80,null,null,null,null,null,78,80],[81,null,80,null,78,null,76,null],[78,null,null,null,null,null,null,null],
              [null,null,78,null,83,null,null,null],[83,null,null,null,80,null,78,null],[76,null,null,78,null,null,80,null],[78,null,null,null,null,null,null,null]]),
  play(i,at,E,abs=i){const intro=abs<32,q=60/116,s16=q/4,bar=(i>>4)%16,k=i%16,cho=bar>=8,
   C=[[64,68,71],[63,66,71],[64,68,71],[63,66,71],[64,68,71],[63,66,71],[61,64,68],[61,64,69],[63,66,71],[64,68,73],[64,69,73],[63,66,71],[64,68,73],[63,66,71],[64,69,73],[63,66,71]][bar],
   RT=[40,35,40,35,40,35,37,33,35,37,33,35,37,35,33,35][bar];
   // 70s rock band: warm overdriven guitar, organ, bass in eighths and a straight rock beat
   // organ: a soft held chord on every bar, a little brighter in the chorus
   if(k==0)C.forEach(n=>{E.voice(n,at,4*q,{type:'triangle',g:cho?.016:.012,a:.08,wet:.4,vib:6});E.voice(n+12,at,4*q,{type:'sine',g:.006,a:.08,wet:.4})});
   // jangly clean guitar picking the chord in eighths
   if(k%2==0)E.voice(C[(k/2)%3],at,s16*2.4,{type:'sawtooth',g:.012,a:.004,cut:1800,wet:.3,echo:.08});
   const m=this.lead(i);
   if(intro){if(m!=null)E.lead(m-12,at,q*.8);return}
   // rock guitar: overdriven power chords chugging in eighths, a long open chord on 1 and the push before 3
   const PW=[RT+12,RT+19,RT+24];if(k==0||k==6)PW.forEach((n,j)=>E.voice(n,at,q*(k==0?1.4:1.1),{type:'sawtooth',g:.02,a:.006,dist:1,cut:2000,det:j?4:-4,wet:.2}));
   else if(k%2==0)PW.slice(0,2).forEach(n=>E.voice(n,at,s16*1.1,{type:'sawtooth',g:.013,a:.004,dist:1,cut:1300}));
   // bass: driving eighths on the root
   if(k%2==0)E.voice(RT,at,s16*1.6,{type:'triangle',g:.3,cut:1000});
   // rock beat: kick on 1, the "and" of 2 and 3, snare on 2 and 4, eighth hi-hats, a crash when the band comes in and at each chorus
   if(k==0||k==8||k==6)E.kick(at,.55,46);if(k==4||k==12)E.snare(at,.3);if(k%2==0)E.hat(at,k%4?.05:.07);if(k==0&&(bar==8||abs==32))E.noise(at,.18,{g:.05,hp:5000});
   // the sung lead: two soft saws and a low sine with a little vibrato; in the chorus a second voice a third below
   if(m!=null){const L=cho?q*1.5:q*.8;E.lead(m-12,at,L);
    if(cho){const SC=[4,6,8,9,11,1,3];let x=m,c=0;while(c<2){x--;if(SC.includes(x%12))c++}E.lead(x-12,at,L,{g:.028,echo:0})}}}},
 /* Domingo (Senior): a sunny laid-back groove in A-flat major, a pentatonic call sung twice and a group answer. Groove: hits on 1, the a of 1, 2, 3 and 4. It opens with a soft pad and the lead for two bars, then bass, piano and drums come in together; claps on 2 and 4, electric piano chops. */
 domingo:{title:'Domingo',by:'Mariana Ortega',bpm:98.5,len:128,level:'senior',
  lead:from8([[76,null,76,74,null,72,null,69],[72,null,null,69,null,67,null,null],[76,null,79,null,76,74,null,72],[72,null,69,null,67,null,null,null],
              [79,null,79,76,null,74,null,76],[74,null,null,72,null,69,null,null],[76,null,74,null,72,null,69,null],[69,null,null,null,64,null,null,null]]),
  harm:from8([[null,null,null,null,null,null,null,null],[69,null,null,67,null,64,null,null],[null,null,null,null,null,null,null,null],[69,null,67,null,64,null,null,null],
              [null,null,null,null,null,null,null,null],[72,null,null,69,null,67,null,null],[null,null,null,null,null,null,null,null],[64,null,null,null,60,null,null,null]]),
  play(i,at,E,abs=i){const V=(m,t,d,o={})=>E.voice(m-4,t,d,o.glide!=null?{...o,glide:o.glide-4}:o),intro=abs<32,q=60/98.5,s16=q/4,bar=(i>>4)%8,k=i%16,C=[[60,64,67,71],[65,69,72,76],[67,71,74,77],[69,72,76,79]][bar%4],RT=[48,41,43,45][bar%4];
   // the groove: hits on 1, the "a" of 1, 2, 3 and 4, and air in between
   const HIT=[0,3,4,8,12].includes(k);
   // bass: low root on 1, 3 and the pickup, the octave on 2 and 4
   const m=this.lead(i),h=this.harm(i);
   // opening: a soft pad swells in under the lead with a light shaker; no bass, no chops yet
   if(intro){if(k==0)E.pad(C.map(x=>x+8),at,4*q,.022);if(k%4==2)E.shaker(at,.02);if(m!=null)E.lead(m-4,at,q*.75,{g:.05,wet:.5});return}
   const BW={0:RT,3:RT-2,4:RT+12,8:RT,12:RT+12};if(BW[k]!=null)V(BW[k],at,s16*(k==3?.9:k==0||k==8?2.6:1.4),{type:'triangle',g:.32,cut:900});
   // electric piano chops on the same hits
   if(HIT)C.forEach((n,j)=>{V(n,at+j*.006,s16*1.6,{type:'sine',g:.035,a:.006,wet:.3,det:5});V(n,at+j*.006,s16*.9,{type:'triangle',g:.01,a:.006,cut:1600})});
   // drums: kick on 1 and 3 with a soft pickup, claps on 2 and 4, a shaker on every sixteenth, a little louder between the beats
   if(k==0||k==8)E.kick(at,.55,44);if(k==3)E.kick(at,.2,44);if(k==4||k==12)E.noise(at,.06,{g:.09,bp:1800,q:3});E.shaker(at,k%4==2?.035:.018);
   if(k==0)E.pad(C.map(x=>x+8),at,4*q);
   if(m!=null)E.lead(m-4,at,q*.75,{g:.055,wet:.4});
   if(h!=null)E.lead(h-4,at,q*.75,{g:.035,wet:.4,echo:0})}},
 /* Papeleo (Creative Director): dark and minor. Opens with only shouts and claps for two bars, then the round 808 bass comes in; a chanted lead on few notes, hard dembow, sharp cuts and a jazzy piano breath */
 papeleo:{title:'Papeleo',by:'Mariana Ortega',bpm:100,vol:.6,len:128,level:'director',
  lead:from16([[76,null,76,76,null,null,78,null,76,null,76,76,null,null,79,null],[76,null,76,76,null,null,71,null,71,null,76,null,null,null,null,null],
               [78,null,78,78,null,null,79,null,78,null,null,76,null,76,71,null],[76,null,76,null,79,null,78,null,76,null,71,null,76,null,null,null],
               [null,null,null,null,79,null,null,null,78,null,null,null,76,null,null,null],[76,null,null,null,78,null,null,null,79,null,null,null,71,74,76,78],
               [79,null,79,79,null,null,78,null,76,null,76,78,null,null,null,null],[76,null,76,71,null,null,76,null,71,null,76,null,null,null,null,null]]),
  play(i,at,E,abs=i){const V=(m,t,d,o={})=>E.voice(m-4,t,d,o.glide!=null?{...o,glide:o.glide-4}:o),intro=abs<32,q=60/100,s16=q/4,bar=(i>>4)%8,k=i%16,BASS=[40,40,36,43];const brk=bar==4||bar==5,m=this.lead(i);
   // the crew shout: a gang of five rough voices with an open "o" vowel, loud and up front, answering the beat
   const SH=brk?{}:bar%2==0?{0:[71,.14],3:[71,.1],6:[74,.26]}:bar==3?{8:[69,.1],10:[71,.1],12:[74,.3]}:{};const sh=SH[k];
   if(sh){for(let v=0;v<5;v++)V(sh[0]+(v==4?-12:0),at+v*.009,sh[1],{type:'square',g:.02,a:.015,cut:1500,det:(v-2)*3,wet:.25});E.noise(at,.12,{g:.07,bp:700,q:4});E.noise(at+.01,.12,{g:.05,bp:1150,q:5})}
   // it opens with no bass: only the shouts, claps and the lead for two bars
   if(intro){if(k==4||k==12)E.clap(at,.18);if(m!=null)E.lead(m-4,at,s16*2.6,{g:.05});return}
   // the jazz breath: dissonant piano clusters and a quick run, then a rising growl back in
   if(brk){if(k%4==2)E.shaker(at,.02);const CL=bar==4?[[52,55,59,62,66],[48,52,55,59,64]]:[[57,60,64,67,71],[47,51,54,57,60]];
    if(k==0||k==8)CL[k/8].forEach((n,j)=>V(n,at+j*.014,q*1.6,{type:'triangle',g:.055,wet:.5}));
    if(bar==4&&k>=10)V([83,81,78,76,74,71][k-10],at,s16*.9,{type:'triangle',g:.03,wet:.4});
    if(bar==5&&k>=12)V([52,59,64,67][k-12],at,s16,{type:'sawtooth',g:.06,cut:600+(k-12)*500});
    if(m!=null)E.lead(m-4,at,s16*1.5,{g:.045});return}
   // sudden cuts: total silence for a beat, like the track stops to breathe
   if((bar==1||bar==6)&&k>=12){if(k==12)V(64,at,s16*1.2,{type:'square',g:.045,cut:1600});return}
   if(bar==7&&k>=12){if(k==12)V(52,at,q,{type:'sawtooth',g:.09,cut:500});return}
   // hard dembow
   if(k%4==0)E.kick(at,.7,36);if([3,6,11,14].includes(k))E.clap(at,.2);if(k%2==1)E.shaker(at,.03);
   // a round, clean 808 bass
   if([0,3,6,8,11,14].includes(k))V(BASS[bar%4]+12,at,s16*(k==8?3:1.8),{type:'sawtooth',g:.09,cut:900});
   if(k==0||k==8)V(BASS[bar%4],at,q*.9,{type:'sine',g:.26});
   if(k==0)E.pad([[60,63,67],[60,63,67],[56,60,63],[58,63,67]][bar%4],at,4*q,.01);
   if(m!=null)E.lead(m-4,at,s16*2.6,{g:.05})}}
};
/* lookahead player: prepares only the next 120 ms, so it starts at once and never stalls.
   Pausing suspends the audio clock, so the game (which reads this clock) pauses with it. */
function Player(){let A=null,E=null,timer=null,loopName=null,vol=1;
 const P={get ctx(){return A},
  play(name,{steps=Infinity,gain=.8,lead=.05}={}){P.stop();A=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});A.resume();const S=SONGS[name];vol=S.vol||1;E=Engine(A,A.destination,S.tape||0);E.out.gain.value=gain*vol;
   const s16=60/S.bpm/4;E.dl.delayTime.value=s16*3;let i=0,t=A.currentTime+lead;const t0=t;
   const tick=()=>{if(!A)return;while(t<A.currentTime+.12&&i<steps){S.play(i%S.len,t,E,i);i++;t+=s16}if(i>=steps)clearInterval(timer)};tick();timer=setInterval(tick,25);return t0},
  stop(){clearInterval(timer);timer=null;if(A){const a=A;try{E.out.gain.setTargetAtTime(0,a.currentTime,.015)}catch(e){}setTimeout(()=>a.close(),80);A=null;E=null}},
  pause(){if(A)A.suspend()},resume(){if(A)A.resume()},
  gain(v){if(E)E.out.gain.setTargetAtTime(v*vol,A.currentTime,.05)},
  chime(){if(E){const t=A.currentTime;[84,88,91,96].forEach((m,i)=>E.voice(m,t+i*.06,.3,{g:.06,wet:.5}))}}};
 return P}
window.HMH_SONGS=SONGS;window.HMH_Player=Player;
})();
