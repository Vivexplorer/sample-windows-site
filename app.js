const $=s=>document.querySelector(s),val=n=>$(`input[name=${n}]:checked`).value,cap=s=>s[0].toUpperCase()+s.slice(1);
// Little scenes behind the glass. Each is drawn on a 100 by 100 square, standing on the bottom edge.
const IN={
lamp:'<path d="M50 100V58" stroke="#152a52" stroke-width="5"/><path d="M32 60l9-26h18l9 26z" fill="#ffc93c"/>',
plant:'<path d="M36 74h28l-4 26H40z" fill="#e5532d"/><path d="M50 76C46 50 30 46 26 34c16 0 24 12 24 26 0-18 6-32 24-36 0 18-12 30-24 52z" fill="#2f7d4f"/>',
duck:'<path d="M26 82c0-12 12-14 22-12 2-6-2-10-2-16a13 13 0 0 1 26 0c0 12 6 16 2 30-2 10-12 16-24 16s-24-6-24-18z" fill="#ffc93c"/><path d="M71 52l13 4-13 5z" fill="#e5532d"/><circle cx="62" cy="50" r="3" fill="#152a52"/>',
books:'<path d="M12 78h76v6H12z" fill="#152a52"/><path d="M20 44h10v34H20z" fill="#e5532d"/><path d="M32 38h12v40H32z" fill="#2456a6"/><path d="M46 48h9v30h-9z" fill="#2f7d4f"/><path d="M60 47l9-3 11 33-9 3z" fill="#ffc93c"/>',
flowers:'<path d="M40 72h20l-3 28H43z" fill="#2456a6"/><path d="M50 74V44M50 70L34 50M50 70l16-20" stroke="#2f7d4f" stroke-width="4" fill="none"/><g fill="#e5532d"><circle cx="50" cy="38" r="10"/><circle cx="31" cy="46" r="9"/><circle cx="69" cy="46" r="9"/></g>',
cat:'<path d="M34 100c-4-22 2-34 8-40l-3-20 11 8h8l11-8-3 20c8 8 12 22 9 40z" fill="#152a52"/><path d="M75 98c14-2 18-14 12-26" stroke="#152a52" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#ffc93c"><circle cx="48" cy="57" r="3"/><circle cx="60" cy="57" r="3"/></g>',
dog:'<path d="M30 100c-2-20 4-30 12-34h18c10 6 14 18 12 34z" fill="#a8632f"/><rect x="35" y="36" width="32" height="34" rx="14" fill="#a8632f"/><path d="M35 40c-10 2-11 20-6 26 6-2 8-12 9-22zM67 40c10 2 11 20 6 26-6-2-8-12-9-22z" fill="#6d3c1b"/><circle cx="45" cy="51" r="3" fill="#152a52"/><circle cx="57" cy="51" r="3" fill="#152a52"/><ellipse cx="51" cy="60" rx="5" ry="4" fill="#152a52"/>'};
const ALL=[];SIDES.forEach((s,i)=>['up','down'].forEach(f=>s[f].forEach(w=>{if(w!=='door')ALL.push({id:ALL.length,side:i,f,kind:w[0],room:w[1],see:w[2],on:!!w[3]})})));
let side=0;
const price=w=>KIND[w.kind][+val('how')]+(w.f==='up'?UPSTAIRS:0),picked=()=>ALL.filter(w=>w.on),raw=()=>picked().reduce((a,w)=>a+price(w),0),bill=()=>picked().length?Math.max(MINIMUM,raw()):0;
const pane=w=>`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h100v100H0z" fill="#fbe3b4"/><path d="M0 0h100L0 78z" fill="#fff" opacity=".35"/></svg><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${IN[w.see]||''}</svg>`;
function build(){for(const f of ['up','down']){let k=0;const mine=ALL.filter(w=>w.side===side&&w.f===f);$('#'+f).innerHTML=SIDES[side][f].map(x=>{if(x==='door')return'<i class="door"></i>';const w=mine[k++];return`<div class="slot ${w.kind}"><button type="button" class="win ${w.kind}" data-id="${w.id}">${pane(w)}<i class="film"></i></button><span class="tag" aria-hidden="true"></span></div>`}).join('')}draw()}
function draw(){const n=picked().length,r=raw(),t=bill(),how=+val('how')===2?'inside and out':'outside';
 document.querySelectorAll('.win').forEach(b=>{const w=ALL[b.dataset.id];b.setAttribute('aria-pressed',w.on);b.setAttribute('aria-label',`${w.room}, ${KIND[w.kind][0].toLowerCase()}, $${price(w)}`);b.nextElementSibling.textContent='$'+price(w)});
 document.body.classList.toggle('from',FROM&&t>0);$('#total').textContent='$'+t;
 $('#count').textContent=!n?'Tap a window to start':r<MINIMUM?`Minimum visit. Add $${MINIMUM-r} of windows free.`:`${n} window${n>1?'s':''}, ${how}`;
 const two=new Set(picked().map(w=>w.side)).size>1,by=SIDES.map((s,i)=>[s.name.toLowerCase(),picked().filter(w=>w.side===i).length]).filter(x=>x[1]).map(x=>`${x[1]} in ${x[0]==='back'?'back':x[0]==='front'?'front':'the '+x[0]}`).join(' and ');
 $('#sum').textContent=n?`${n} window${n>1?'s':''}${two?', '+by+',':by.slice(String(n).length)+","} washed ${how}. ${FROM?'From ':''}$${t}.`:'No windows yet. Go back up and tap a few.';$('#ask').disabled=!n;$('#done').textContent=''}
$('#sides').innerHTML=SIDES.map((s,i)=>`<label><input type="radio" name="side" value="${i}" ${i?'':'checked'}><span>${s.name}</span></label>`).join('');
$('#sides').addEventListener('change',()=>{side=+val('side');build()});document.querySelectorAll('input[name=how]').forEach(i=>i.addEventListener('change',draw));
$('.wall').addEventListener('click',e=>{const b=e.target.closest('.win');if(!b)return;const w=ALL[b.dataset.id];w.on=!w.on;draw()});
$('#rates').innerHTML=Object.values(KIND).map(k=>`<tr><th scope="row">${k[0]}</th><td>$${k[1]}</td><td>$${k[2]}</td></tr>`).join('');
$('#rule').textContent=`Upstairs windows are $${UPSTAIRS} more, because we bring the ladder. The smallest visit is $${MINIMUM}.`;
const now=new Date(),days=[];for(let d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);days.length<10;d.setDate(d.getDate()+1))if(!CLOSED.includes(d.getDay())&&!HOLIDAYS.includes(`${d.getMonth()+1}-${d.getDate()}`))days.push(new Date(d));
const f=(d,o)=>d.toLocaleDateString('en-US',o);
$('#days').innerHTML=days.map((d,i)=>`<label><input type="radio" name="day" value="${f(d,{weekday:'long',month:'long',day:'numeric'})}" ${i?'':'checked'}><span>${f(d,{weekday:'short'})}<em>${d.getDate()}</em>${f(d,{month:'short'})}</span></label>`).join('');
$('#book').addEventListener('change',()=>$('#done').textContent='');
$('#book').addEventListener('submit',e=>{e.preventDefault();const when=`${val('day')}, ${val('time')}`,out=$('#done');
 if(!EMAIL&&!PHONE){out.textContent=`${when}. This is a sample, so nothing was booked. A real site would ask for your name and address here.`;return}
 const text=`Hi, I'd like my windows washed on ${when}.\n${$('#sum').textContent}\n\nName:\nAddress:\nPhone:`,mail=`mailto:${EMAIL}?subject=${encodeURIComponent('Window washing, '+when)}&body=${encodeURIComponent(text)}`;
 const sms=`sms:${PHONE}?&body=${encodeURIComponent(text)}`,first=EMAIL?mail:sms;
 out.textContent=`Your ${EMAIL?'email':'texting'} app should open with ${when} filled in. Add your name and address, then press send. We book it when we reply. `;
 const add=(t,u)=>{const l=document.createElement('a');l.href=u;l.textContent=t;out.append(l,' ')};
 add(EMAIL?'Open the email again':'Open the text again',first);if(EMAIL&&PHONE)add('Text it instead',sms);
 (window.openMail||(u=>location.href=u))(first)});
build();
