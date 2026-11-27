const entries=[
['files','NOCTURNE // 404','Corrupted archive index claims to contain 12,000 lost pages.','0.04 BTC','UNVERIFIED','11 views'],
['services','GHOSTWRITER','Fictional service promising impossible anonymity.','$666','SUSPICIOUS','28 views'],
['tools','NULL KEY','Imaginary utility with a dramatic changelog and no functionality.','FREE','MOCK TOOL','83 views'],
['oddities','THE RED PHONE','Disconnected hotline with made-up number and strange reviews.','???','ODDITY','6 views'],
['files','DARK ARCHIVE 7','Prop listing for an encrypted folder. No file exists.','0.12 BTC','SEALED','41 views'],
['services','CLEAN SLATE','Fake reputation-repair listing with absurd promises.','$120','SHADY','19 views'],
['tools','TRACE//ZERO','Pretend network utility. Only displays an info notice.','FREE','MOCK TOOL','52 views'],
['oddities','LAST SEEN ONLINE','Fictional profile with a mysterious activity log.','???','UNLISTED','13 views'],
['files','BLACKBOX.DAT','Fictional data file listing with display-only checksum.','0.08 BTC','UNKNOWN','34 views'],
['services','MIDNIGHT COURIER','Imaginary delivery service. Entire listing is lore.','$89','NO REVIEWS','7 views'],
['tools','STATIC GENERATOR','Toy page that creates random strings locally.','FREE','MOCK TOOL','64 views'],
['oddities','ROOM 0','Blank description and fake comments.','???','GLITCHED','3 views']
];
const grid=document.querySelector('#grid'),search=document.querySelector('#search');let filter='all';
function render(){const q=search.value.toLowerCase();const found=entries.filter(e=>(filter==='all'||e[0]===filter)&&e.join(' ').toLowerCase().includes(q));grid.innerHTML=found.map((e,i)=>`<article class="card"><div class="cardtop"><span class="tag">${e[4]}</span><span>ID RR-${String(i+7).padStart(3,'0')}</span></div><h3>${e[1]}</h3><p>${e[2]}</p><div class="meta"><span>${e[5]} · ${e[0].toUpperCase()}</span><span class="price">${e[3]}</span></div><button class="details" data-title="${e[1]}">[ VIEW ENTRY ↗ ]</button></article>`).join('');document.querySelector('#empty').hidden=found.length>0;document.querySelector('#count').textContent=String(found.length).padStart(3,'0')}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));render()}));
search.addEventListener('input',render);
grid.addEventListener('click',e=>{const b=e.target.closest('.details');if(b)alert(`${b.dataset.title}\n\nFictional entry only. No service, file, purchase or external link exists.`)});
document.querySelector('#random').addEventListener('click',()=>{const e=entries[Math.floor(Math.random()*entries.length)];search.value=e[1];filter='all';document.querySelectorAll('.filters button').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));render();document.querySelector('#directory').scrollIntoView({behavior:'smooth'})});
function tick(){document.querySelector('#clock').textContent=new Date().toLocaleTimeString('en-GB')}tick();setInterval(tick,1000);
document.querySelector('#terminalJump').addEventListener('click',()=>document.querySelector('#terminal').scrollIntoView({behavior:'smooth'}));
const form=document.querySelector('#cmdform'),input=document.querySelector('#cmd'),output=document.querySelector('#output');
form.addEventListener('submit',e=>{e.preventDefault();const c=input.value.trim().toLowerCase();if(!c)return;const answers={help:'Commands: help, ls, status, whoami, clear, scan. Pretend commands only.',ls:'index/ listings/ redroom.txt (fictional directory)',status:'NODE STATUS: MOCK // UPTIME: 00:00:00 // CONNECTIONS: 0',whoami:'guest // no account exists',scan:'Scan complete: no network activity performed. Visual prop only.'};output.innerHTML+=`<p><b>guest@redroom</b>:~$ ${c.replace(/[<>]/g,'')}</p><p>${c==='clear'?'':(answers[c]||'Command not found. Try help.')}</p>`;if(c==='clear')output.innerHTML='';input.value='';output.scrollTop=output.scrollHeight});
render();
