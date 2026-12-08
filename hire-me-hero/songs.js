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
 const NB={};for(const d of[.04,.06,.12,.18]){const nb=A.createBuffer(1,Math.ceil(A.sampleRate*d),A.sampleRate),x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);NB[d]=nb}
 const CURVE=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;CURVE[i]=13*x/(1+12*Math.abs(x))}
 const E={out:g,
  voice(m,at,d,{type='triangle',g:gn=.1,a=.01,wet=0,det=0,glide=null,dist=0,cut=0}={}){const o=A.createOscillator(),v=A.createGain();o.type=type;o.frequency.setValueAtTime(hz(glide??m),at);if(glide!=null)o.frequency.exponentialRampToValueAtTime(hz(m),at+.06);o.detune.value=det;
   let n=o;if(dist){const ws=A.createWaveShaper();ws.curve=CURVE;n.connect(ws);n=ws}if(cut){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;n.connect(f);n=f}
   v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+a);v.gain.exponentialRampToValueAtTime(.0001,at+d);n.connect(v);v.connect(g);if(wet){const w=A.createGain();w.gain.value=wet;v.connect(w).connect(rev)}o.start(at);o.stop(at+d+.05)},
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
 /* Clarity (Junior): bright and warm, strummed chords that shimmer, tambourine, a sweet sung-like lead. For Pia. */
 clarity:{title:'Clarity',by:'Mariana Ortega',bpm:114,len:128,level:'junior',
  lead:from8([[78,null,78,76,null,74,null,null],[73,null,null,76,null,78,null,null],[79,null,79,78,null,76,null,74],[76,null,null,null,73,null,null,null],
              [78,null,78,76,null,74,null,null],[73,null,null,76,null,81,null,null],[79,null,78,null,76,null,74,null],[74,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/114,s16=q/4,bar=(i>>4)%8,k=i%16,c=bar%4,CH=[[62,66,69,74],[61,66,69,73],[59,62,67,71],[57,61,64,69]],ROOT=[38,42,43,45];
   // strummed chord on every 8th, accented on the offbeat like a bright acoustic guitar
   if(k%2==0){const acc=k%4==2;CH[c].forEach((n,j)=>E.voice(n,at+j*.012,q*.45,{type:'triangle',g:acc?.04:.025,wet:.5,det:j%2?8:-8}))}
   // twinkle: a high bell arpeggio that sparkles
   if(k%2==1)E.voice(CH[c][[3,2,1,2][(k>>1)%4]]+24,at,s16*2.5,{type:'sine',g:.03,wet:.9});
   if(k%2==0)E.tamb(at,k%4==2?.07:.035);
   if(k%8==0)E.kick(at,.55,42);if(k%8==4)E.snare(at,.2);if(k==14)E.kick(at,.3,42);
   if(k%2==0)E.voice(ROOT[c]+(k%8==6?12:0),at,q*.42,{type:'sine',g:.22});
   if(k==0)E.voice(CH[c][0]-12,at,4*q,{type:'sawtooth',g:.016,a:.5,wet:.9,cut:1200});
   const m=this.lead(i);if(m!=null)E.voice(m,at,q*.8,{type:'square',g:.035,wet:.5,cut:3400})}},
 /* Domingo (Senior): a joyful township-jazz groove, bouncing bass, syncopated guitar plucks, brass riffs and claps */
 domingo:{title:'Domingo',by:'Mariana Ortega',bpm:124,len:128,level:'senior',
  lead:from16([[72,null,null,76,null,null,79,null,77,null,76,null,74,null,72,null],[71,null,null,74,null,null,77,null,76,null,74,null,72,null,null,null],
               [72,null,null,76,null,null,79,null,81,null,79,null,77,null,76,null],[74,null,72,null,71,null,72,null,null,null,null,null,null,null,null,null],
               [72,null,76,null,79,null,76,null,77,null,null,76,null,74,null,null],[74,null,77,null,79,null,77,null,76,null,null,74,null,72,null,null],
               [72,null,76,null,79,null,81,null,79,null,77,null,76,null,74,null],[72,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/124,s16=q/4,bar=(i>>4)%8,k=i%16,PROG=[[48,52,55],[53,57,60],[48,52,55],[55,59,62]],c=PROG[bar%4],root=c[0]-12;
   // bass that bounces: root, fifth, octave
   const BL=[0,null,7,null,12,null,7,null,0,null,7,12,null,7,null,4];if(BL[k]!=null)E.voice(root+BL[k],at,s16*1.6,{type:'triangle',g:.24,cut:1200});
   // guitar plucks on the upbeats
   if([2,6,10,13].includes(k))c.forEach((n,j)=>E.voice(n+12,at+j*.008,s16*1.2,{type:'square',g:.022,cut:2600}));
   // brass stab riff every 2 bars
   if(bar%2==1&&(k==8||k==11))c.forEach(n=>E.voice(n+12,at,q*.35,{type:'sawtooth',g:.03,cut:1800,wet:.3}));
   if(k%4==0)E.kick(at,.6,44);if(k%8==4)E.clap(at,.3);if(k%2==1)E.shaker(at,.04);if(k%4==2)E.hat(at,.05);
   const m=this.lead(i);if(m!=null)E.voice(m,at,q*.45,{type:'square',g:.04,wet:.3,cut:3000})}},
 /* Papeleo (Creative Director): hard dembow, distorted bass, sharp cuts and a jazzy piano breath */
 papeleo:{title:'Papeleo',by:'Mariana Ortega',bpm:100,len:128,level:'director',
  lead:from16([[76,null,null,74,null,71,null,76,null,74,null,71,null,null,67,null],[null,null,79,null,76,null,74,null,79,null,76,null,74,null,71,null],
               [76,null,null,74,null,71,null,76,null,74,null,71,null,67,null,64],[67,null,71,null,74,null,76,null,79,null,null,null,null,null,null,null],
               [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null,null,null,null,64,67,71,74],
               [76,null,76,74,null,71,null,76,null,76,74,null,71,null,67,null],[64,null,67,null,71,null,74,null,76,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/100,s16=q/4,bar=(i>>4)%8,k=i%16,BASS=[40,40,43,45];const brk=bar==4||bar==5;
   if(brk){if(k%2==1)E.hat(at,.03);const PI=bar==4?[[52,59,62,66,69],[57,60,64,67,71]]:[[54,57,60,64,67],[47,54,57,62,66]];
    if(k==0||k==8)PI[k/8].forEach((n,j)=>E.voice(n,at+j*.018,q*1.8,{type:'triangle',g:.06,wet:.5}));
    const m=this.lead(i);if(m!=null)E.voice(m,at,s16*1.5,{type:'square',g:.04,cut:2600});return}
   if(bar==7&&k>=12){if(k==12)E.voice(52,at,q,{type:'sawtooth',g:.12,dist:1,cut:500,glide:64});return}
   if(k%4==0)E.kick(at,.95,38);if([3,6,11,14].includes(k))E.clap(at,.32);if(k%2==1)E.hat(at,.05);
   if([0,3,6,8,11,14].includes(k))E.voice(BASS[bar%4],at,s16*1.8,{type:'sawtooth',g:.15,dist:1,cut:900,glide:k==8?BASS[bar%4]+7:null});
   const m=this.lead(i);if(m!=null)E.voice(m,at,s16*1.4,{type:'square',g:.045,glide:m+2,cut:2600,wet:.25})}}
};
/* lookahead player: prepares only the next 120 ms, so it starts at once and never stalls.
   Pausing suspends the audio clock, so the game (which reads this clock) pauses with it. */
function Player(){let A=null,E=null,timer=null,loopName=null;
 const P={get ctx(){return A},
  play(name,{steps=Infinity,gain=.8,lead=.05}={}){P.stop();A=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});A.resume();E=Engine(A,A.destination);E.out.gain.value=gain;
   const S=SONGS[name],s16=60/S.bpm/4;let i=0,t=A.currentTime+lead;const t0=t;
   const tick=()=>{if(!A)return;while(t<A.currentTime+.12&&i<steps){S.play(i%S.len,t,E);i++;t+=s16}if(i>=steps)clearInterval(timer)};tick();timer=setInterval(tick,25);return t0},
  stop(){clearInterval(timer);timer=null;if(A){A.close();A=null;E=null}},
  pause(){if(A)A.suspend()},resume(){if(A)A.resume()},
  gain(v){if(E)E.out.gain.setTargetAtTime(v,A.currentTime,.05)},
  chime(){if(E){const t=A.currentTime;[84,88,91,96].forEach((m,i)=>E.voice(m,t+i*.06,.3,{g:.06,wet:.5}))}}};
 return P}
window.HMH_SONGS=SONGS;window.HMH_Player=Player;
})();
