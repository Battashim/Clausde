/* ---------- Foundations 5 & 7: transition clock, birth-month checker ---------- */
(function(){
const $=id=>document.getElementById(id);
if(!$('tcLost')) return;
const store={get(k,d){try{const v=localStorage.getItem('fnd:'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('fnd:'+k,JSON.stringify(v))}catch(e){}}};

/* Transition clock: lost → 8 s to win it back; won → 10 s to shoot */
const st=store.get('tc',{lostIn:0,lostAll:0,wonIn:0,wonAll:0});
let mode=null,start=0,raf=0;
const LIMIT={lost:8,won:10};
function stats(){
  const p=(a,b)=>b?Math.round(a/b*100)+'%':'–';
  $('tcStats').innerHTML='';
  [['Won back in 8 s',st.lostIn+' / '+st.lostAll],['Success',p(st.lostIn,st.lostAll)],['Shot in 10 s',st.wonIn+' / '+st.wonAll],['Success',p(st.wonIn,st.wonAll)]].forEach(([k,v])=>{const d=document.createElement('div');const s=document.createElement('small');s.textContent=k;const b=document.createElement('b');b.textContent=v;d.appendChild(s);d.appendChild(b);$('tcStats').appendChild(d)});
}
function setFace(t,label,state){$('tcTime').textContent=t;$('tcMode').textContent=label;$('tcTime').parentElement.dataset.state=state||''}
function begin(m){
  if(mode)finish(false);
  mode=m;start=performance.now();$('tcHit').disabled=false;
  $('tcHit').textContent=m==='lost'?'Won it back ✓':'Shot taken ✓';
  const loop=now=>{if(!mode)return;const left=LIMIT[mode]-(now-start)/1000;
    if(left<=0){finish(false);return}
    setFace(left.toFixed(1),mode==='lost'?'Win it back!':'Shoot!',left<3?'hot':'run');raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
}
function finish(ok){
  if(!mode)return;cancelAnimationFrame(raf);
  if(mode==='lost'){st.lostAll++;if(ok)st.lostIn++}else{st.wonAll++;if(ok)st.wonIn++}
  setFace(ok?'✓':'✗',ok?'In time':'Too slow',ok?'ok':'bad');
  mode=null;$('tcHit').disabled=true;store.set('tc',st);stats();
}
$('tcLost').onclick=()=>begin('lost');$('tcWon').onclick=()=>begin('won');$('tcHit').onclick=()=>finish(true);
$('tcReset').onclick=()=>{if(mode){cancelAnimationFrame(raf);mode=null}Object.assign(st,{lostIn:0,lostAll:0,wonIn:0,wonAll:0});store.set('tc',st);setFace('0.0','Ready');$('tcHit').disabled=true;stats()};
setFace('0.0','Ready');stats();

/* Birth-month checker */
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const counts=store.get('rae',Array(12).fill(0));
const box=$('raeMonths');
MONTHS.forEach((m,i)=>{const b=document.createElement('button');b.type='button';b.className='rae-m';b.setAttribute('aria-label',m+': add a player');
  b.innerHTML=`<small>${m}</small><b>${counts[i]}</b>`;b.onclick=()=>{counts[i]++;store.set('rae',counts);draw()};box.appendChild(b)});
function draw(){
  [...box.children].forEach((b,i)=>b.querySelector('b').textContent=counts[i]);
  const q=[0,1,2,3].map(k=>counts.slice(k*3,k*3+3).reduce((a,c)=>a+c,0)),total=q.reduce((a,c)=>a+c,0);
  const out=$('raeOut');out.innerHTML='';
  const bars=document.createElement('div');bars.className='rae-bars';
  ['Jan–Mar','Apr–Jun','Jul–Sep','Oct–Dec'].forEach((n,k)=>{const pct=total?Math.round(q[k]/total*100):0;const r=document.createElement('div');r.className='rae-bar';
    r.innerHTML=`<span>${n}</span><i><b style="width:${pct}%"></b></i><em>${q[k]} · ${pct}%</em>`;bars.appendChild(r)});
  out.appendChild(bars);
  const p=document.createElement('p');p.style.fontWeight='700';
  if(total<8)p.textContent=total?`${total} players added. Add the whole squad (at least 8) for a fair picture.`:'Add your squad to see the picture.';
  else{const first=q[0]/total,last=q[3]/total;
    p.textContent=first>=.35&&first>last*1.8?`Strong relative age effect: ${Math.round(first*100)}% born in Jan–Mar, only ${Math.round(last*100)}% in Oct–Dec. You may be missing talented late-born players. Look again at your trials and consider bio-banding some sessions.`:
      first>last*1.3?`Some relative age effect: more early-born players than late-born. Watch it at your next selection.`:
      `Balanced squad across the year. Well done: you are judging skill, not birthdays.`;}
  out.appendChild(p);
}
$('raeReset').onclick=()=>{counts.fill(0);store.set('rae',counts);draw()};
draw();
})();
