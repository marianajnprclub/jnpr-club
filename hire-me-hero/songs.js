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
 /* Clarity (Junior): for Pia. Bright late-80s pop: a steady eighth-note bass, chiming arpeggios with echo, a warm pad and a sweet sung lead. */
 clarity:{title:'Clarity',by:'Mariana Ortega',bpm:115,len:128,level:'junior',
  lead:from8([[76,null,76,null,78,76,null,null],[75,null,null,73,null,71,null,null],[76,null,80,null,78,null,76,null],[78,null,null,null,75,null,null,null],
              [80,null,80,78,null,76,null,78],[78,null,75,null,null,null,73,null],[76,null,75,null,73,null,71,null],[73,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/115,s16=q/4,bar=(i>>4)%8,k=i%16,C=[[64,68,71],[63,66,71],[64,68,71],[63,66,71],[64,68,71],[63,66,71],[61,64,68],[61,64,69]][bar],RT=[40,35,40,35,40,35,37,33][bar];
   // driving bass: every eighth on the root, octave bounce on the last one
   if(k%2==0)E.voice(RT+(k==14?12:0),at,q*.4,{type:'triangle',g:.26,cut:900});
   // chiming 16th arpeggio up high, with a dotted-eighth echo
   const n=C[[0,1,2,1,2,0,1,2,0,1,2,1,2,1,0,1][k]]+12;E.voice(n,at,s16*2,{type:'triangle',g:.03,wet:.6});E.voice(n+12,at+s16*3,s16*1.5,{type:'sine',g:.012,wet:.9});
   // warm pad that swells at each bar
   if(k==0)C.forEach((m,j)=>E.voice(m-12,at,4*q,{type:'sawtooth',g:.012,a:.35,wet:.9,cut:1300,det:j%2?7:-7}));
   // drums: soft four-on-the-floor feel, big snare on 2 and 4, shimmer on the eighths
   if(k%8==0)E.kick(at,.6,42);if(k==10)E.kick(at,.3,42);if(k%8==4){E.snare(at,.24);E.noise(at,.18,{g:.06,hp:3000})}if(k%2==0)E.hat(at,k%4==2?.05:.03);E.shaker(at,.02);
   const m=this.lead(i);if(m!=null)E.voice(m,at,q*.85,{type:'square',g:.03,a:.02,wet:.55,cut:2800})}},
 /* Domingo (Senior): warm South African jazz. Laid-back swing, electric piano, a walking bass, a picked guitar and a sung call with a two-voice answer. */
 domingo:{title:'Domingo',by:'Mariana Ortega',bpm:108,len:128,level:'senior',
  lead:from8([[72,null,72,74,null,72,null,69],[70,null,null,69,null,67,null,null],[72,null,76,null,74,72,null,null],[70,null,69,null,67,null,null,null],
              [77,null,77,76,null,74,null,72],[74,null,null,72,null,70,null,null],[72,null,74,null,72,null,69,null],[67,null,null,null,65,null,null,null]]),
  harm:from8([[null,null,null,null,null,null,null,null],[67,null,null,65,null,64,null,null],[null,null,null,null,null,null,null,null],[67,null,65,null,64,null,null,null],
              [null,null,null,null,null,null,null,null],[70,null,null,69,null,67,null,null],[null,null,null,null,null,null,null,null],[64,null,null,null,60,null,null,null]]),
  play(i,at,E){const q=60/108,s16=q/4,bar=(i>>4)%8,k=i%16,sw=k%4==2?s16*.28:0,C=[[65,69,72,76],[65,70,74,77],[60,65,69,72],[60,64,67,70]][bar%4],RT=[41,46,36,36][bar%4];
   // walking bass: root, fifth, octave and a chromatic step into the next chord
   const nx=[41,46,36,36][(bar+1)%4],BW={0:RT,4:RT+7,8:RT+12,12:RT+7,14:nx-1};if(BW[k]!=null)E.voice(BW[k],at+sw,q*.5,{type:'sine',g:.3,cut:700});
   // electric piano on the offbeats, a little tremolo from two detuned voices
   if(k==2||k==6||k==10||k==14)C.forEach((n,j)=>{E.voice(n,at+sw+j*.01,q*.6,{type:'sine',g:.035,wet:.4,det:6});E.voice(n+12,at+sw+j*.01,q*.3,{type:'triangle',g:.008,det:-6})});
   // picked guitar: short high notes that repeat and skip
   const G=[3,null,2,null,1,null,2,3,null,2,null,1,0,null,1,null][k];if(G!=null)E.voice(C[G]+12,at+sw,s16*.9,{type:'square',g:.016,cut:2400});
   // brushes and a soft rim
   if(k%8==0)E.kick(at,.4,46);if(k%8==4)E.noise(at,.06,{g:.07,bp:2400,q:1.5});if(k%2==0)E.noise(at+sw,.12,{g:k%4==2?.035:.02,hp:4000});
   const m=this.lead(i);if(m!=null)E.voice(m,at,q*.75,{type:'triangle',g:.06,a:.02,wet:.4,cut:2600});
   const h=this.harm(i);if(h!=null)E.voice(h,at,q*.75,{type:'triangle',g:.04,a:.02,wet:.4,cut:2200})}},
 /* Papeleo (Creative Director): hard dembow, distorted bass, sharp cuts and a jazzy piano breath */
 papeleo:{title:'Papeleo',by:'Mariana Ortega',bpm:100,len:128,level:'director',
  lead:from16([[76,null,null,74,null,71,null,76,null,74,null,71,null,null,67,null],[null,null,79,null,76,null,74,null,79,null,76,null,74,null,71,null],
               [76,null,null,74,null,71,null,76,null,74,null,71,null,67,null,64],[67,null,71,null,74,null,76,null,79,null,null,null,null,null,null,null],
               [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null,null,null,null,64,67,71,74],
               [76,null,76,74,null,71,null,76,null,76,74,null,71,null,67,null],[64,null,67,null,71,null,74,null,76,null,null,null,null,null,null,null]]),
  play(i,at,E){const q=60/100,s16=q/4,bar=(i>>4)%8,k=i%16,BASS=[40,40,43,38];const brk=bar==4||bar==5,m=this.lead(i);
   // the jazz breath: dissonant piano clusters and a quick run, then a rising growl back in
   if(brk){if(k%2==1)E.hat(at,.025);const CL=bar==4?[[52,58,59,63,66],[53,57,60,64,71]]:[[54,57,61,62,67],[47,53,58,62,66]];
    if(k==0||k==8)CL[k/8].forEach((n,j)=>E.voice(n,at+j*.014,q*1.6,{type:'triangle',g:.055,wet:.5}));
    if(bar==4&&k>=10)E.voice([83,81,78,76,74,71][k-10],at,s16*.9,{type:'triangle',g:.03,wet:.4});
    if(bar==5&&k>=12)E.voice(40+(k-12)*4,at,s16,{type:'sawtooth',g:.08,dist:1,cut:500+(k-12)*600});
    if(m!=null)E.voice(m,at,s16*1.5,{type:'square',g:.04,cut:2600});return}
   // sudden cuts: total silence for a beat, like the track stops to breathe
   if((bar==1||bar==6)&&k>=12){if(k==12)E.voice(64,at,s16*1.2,{type:'square',g:.06,cut:1600,glide:70});return}
   if(bar==7&&k>=12){if(k==12)E.voice(52,at,q,{type:'sawtooth',g:.14,dist:1,cut:500,glide:64});return}
   // hard dembow
   if(k%4==0)E.kick(at,1,36);if([3,6,11,14].includes(k))E.clap(at,.34);if(k%2==1)E.hat(at,.05);if(k==7||k==15)E.hat(at,.03);
   // heavy distorted 808 that slides
   if([0,3,6,8,11,14].includes(k))E.voice(BASS[bar%4],at,s16*(k==8?3:1.8),{type:'sawtooth',g:.17,dist:1,cut:800,glide:k==8?BASS[bar%4]+12:k==14?BASS[bar%4]-5:null});
   if(k==0)E.voice(BASS[bar%4]-12,at,q*.9,{type:'sine',g:.3,glide:BASS[bar%4]});
   // shouted crew hits
   if((bar==0||bar==2)&&(k==0||k==3))E.voice(k?69:71,at,.09,{type:'square',g:.05,cut:1400,dist:1});
   if(m!=null)E.voice(m,at,s16*1.4,{type:'square',g:.045,glide:m+2,cut:2600,wet:.25})}}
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
