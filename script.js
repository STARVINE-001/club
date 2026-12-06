{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico={
 learn:'<svg viewBox="0 0 56 56" aria-hidden="true"><rect x="8" y="12" width="40" height="28" rx="4" fill="var(--ink)"/><path d="M16 22h16M16 29h24" stroke="var(--bg)" stroke-width="3" stroke-linecap="round"/><path d="M20 46h16" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="22" r="3" fill="#ff4f00"/></svg>',
 build:'<svg viewBox="0 0 56 56" aria-hidden="true"><rect x="10" y="30" width="16" height="16" rx="3" fill="var(--ink)"/><rect x="30" y="30" width="16" height="16" rx="3" fill="var(--ink)"/><rect x="20" y="10" width="16" height="16" rx="3" fill="#ff4f00"/></svg>',
 hack:'<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="30" r="17" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M28 30V19" stroke="#ff4f00" stroke-width="4" stroke-linecap="round"/><path d="M28 30l7 5" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><rect x="23" y="6" width="10" height="5" rx="2" fill="var(--ink)"/></svg>',
 talk:'<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M8 14a4 4 0 014-4h26a4 4 0 014 4v16a4 4 0 01-4 4H20l-8 7v-7a4 4 0 01-4-4z" fill="var(--ink)"/><circle cx="18" cy="22" r="2.5" fill="var(--bg)"/><circle cx="25" cy="22" r="2.5" fill="var(--bg)"/><circle cx="32" cy="22" r="2.5" fill="#ff4f00"/><path d="M46 22v14a4 4 0 01-4 4H28" stroke="var(--ink)" stroke-width="3" fill="none"/></svg>'
};
const tracks=[
 ['learn','Workshops','Hands-on sessions every Thursday: Python basics, prompt engineering, training your first model, deploying an app.','Weekly · all levels'],
 ['build','Project teams','Join a small team for a term and build something real with a mentor, from a campus tool to a research prototype.','Termly · apply in week 2'],
 ['hack','Hackathons','24 hours, free food, prizes and a theme. Form a team on the night or come with friends.','Once a term'],
 ['talk','Talks & reading group','Researchers, founders and alumni on what they\'re working on, plus a fortnightly paper discussion.','Fortnightly']
];
document.getElementById('tracks').innerHTML=tracks.map(t=>`<article class="track">${ico[t[0]]}<h3>${t[1]}</h3><p>${t[2]}</p><small>${t[3]}</small></article>`).join('');

const ev=[
 [2026,12,10,'Workshop','Build a chatbot in an hour','Use an LLM API to make a study-buddy bot for your own course notes. Starter code provided.','6:00 pm','Innovation Lab 204'],
 [2026,12,17,'Talk','AI ethics panel: who is responsible?','Faculty from philosophy, law and computer science on bias, accountability and what students should know.','6:30 pm','Main Lecture Hall'],
 [2027,1,14,'Workshop','Computer vision with your phone camera','Train an image classifier on photos you take in the session, then run it in the browser.','6:00 pm','Innovation Lab 204'],
 [2027,1,23,'Hackathon','Winter Build Day: AI for campus life','24 hours to build something that makes student life better. Teams of up to four, mentors on hand, prizes for the top three.','10:00 am','Student Union'],
 [2027,2,3,'Projects','Project team pitch night','Members pitch ideas for spring project teams. Come to pitch or come to pick a team.','6:00 pm','Innovation Lab 204']
];
const mon=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const today=new Date();today.setHours(0,0,0,0);
document.getElementById('evlist').innerHTML=ev.filter(e=>new Date(e[0],e[1]-1,e[2])>=today).map(e=>{const d=new Date(e[0],e[1]-1,e[2]);return`<li class="ev"><div class="when"><b>${d.getDate()} ${mon[d.getMonth()]}</b><span>${day[d.getDay()]} · ${e[6]}</span></div><div><span class="tag${e[3]==='Hackathon'?' hack':''}">${e[3]}</span><h3>${e[4]}</h3><p>${e[5]}</p></div><div class="meta">${e[7]}</div></li>`}).join('')||'<li class="ev"><div></div><div><h3>New events coming soon</h3><p>Sign up below to hear first.</p></div></li>';

let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const art=k=>{
 if(k===0){let b='';for(let i=0;i<14;i++){const h=20+rnd()*90;b+=`<rect x="${20+i*26}" y="${130-h}" width="16" height="${h}" rx="3" fill="${i===9?'#ff4f00':'#3a3c42'}"/>`}return`<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">${b}</svg>`}
 if(k===1){let c='';for(let y=0;y<5;y++)for(let x=0;x<14;x++){const on=rnd()>.62;c+=`<rect x="${14+x*27}" y="${12+y*26}" width="21" height="20" rx="4" fill="${on?'#ff4f00':'#26272b'}" opacity="${on?.4+rnd()*.6:1}"/>`}return`<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">${c}</svg>`}
 let p='M0 110',q='';for(let x=0;x<=400;x+=20){const y=75+Math.sin(x/38)*30+Math.cos(x/17)*10;p+=` L${x} ${y.toFixed(1)}`;if(x%80===40)q+=`<circle cx="${x}" cy="${y.toFixed(1)}" r="6" fill="#ff4f00"/>`}
 return`<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><path d="${p}" fill="none" stroke="#ecedef" stroke-width="3"/>${q}</svg>`};
const proj=[
 ['Dining hall wait-time predictor','Predicts queue length at each campus dining hall from swipe data and the weather, shown on a simple web dashboard.',['Python','scikit-learn','Time series']],
 ['Lecture note summariser','Turns recorded lectures into searchable notes with key terms and practice questions, built with speech-to-text and an LLM.',['LLMs','Speech-to-text','React']],
 ['Accessible campus map','A route planner that suggests step-free paths using computer vision on photos submitted by students.',['Computer vision','Maps','Mobile']]
];
document.getElementById('projlist').innerHTML=proj.map((p,i)=>`<article class="proj"><div class="art">${art(i)}</div><div class="body"><h3>${p[0]}</h3><p>${p[1]}</p><div class="chips">${p[2].map(c=>`<span>${c}</span>`).join('')}</div></div></article>`).join('');

const team=[['Maya Chen','President'],['Jordan Okafor','Vice president'],['Priya Raman','Workshops lead'],['Leo Martins','Projects lead'],['Sam Rivera','Events & outreach'],['Aisha Bello','Treasurer']];
document.getElementById('teamlist').innerHTML=team.map(t=>`<div class="person"><div class="av" aria-hidden="true">${t[0].split(' ').map(w=>w[0]).join('')}</div><div><b>${t[0]}</b><span>${t[1]}</span></div></div>`).join('');

const faq=[
 ['Do I need to know how to code?','No. Our beginner workshops start from zero, and plenty of members come from design, business, biology and the humanities. Ideas and curiosity count as much as code.'],
 ['How much time does it take?','As much as you like. Workshops are 90 minutes a week. Project teams ask for about three to four hours a week during term.'],
 ['Does it cost anything?','No. Membership, workshops and hackathons are free. We cover food at events and provide cloud credits for project teams.'],
 ['I don\'t have a laptop that can run AI models.','You don\'t need one. We use free cloud notebooks in workshops and have a few loaner laptops at every session.'],
 ['Can I start a project of my own?','Yes. Pitch it at project pitch night at the start of each term and recruit a team from the members.']
];
document.getElementById('faqlist').innerHTML=faq.map((f,i)=>`<details${i===0?' open':''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

document.getElementById('yr').textContent=today.getFullYear();

/* hero network */
const s=document.getElementById('net');
const layers=[['Learn',3],['Build',5],['Test',5],['Ship',2]];
const draw=()=>{
 const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
 const narrow=W<520,top=34,bot=H-26,mx=narrow?34:Math.max(60,W*.08);
 const cols=layers.map((l,i)=>{const x=mx+(W-2*mx)*i/(layers.length-1);const n=narrow&&l[1]>4?4:l[1];const gap=(bot-top)/(n+1);return{name:l[0],x,pts:Array.from({length:n},(_,j)=>[x,top+gap*(j+1)])}});
 let e='',pul='',k=0;
 cols.forEach((c,i)=>{if(i===cols.length-1)return;c.pts.forEach(a=>cols[i+1].pts.forEach(b=>{const d=`M${a[0]} ${a[1]} C${(a[0]+b[0])/2} ${a[1]} ${(a[0]+b[0])/2} ${b[1]} ${b[0]} ${b[1]}`;e+=`<path id="p${k}" d="${d}" fill="none" stroke="#3a3c42" stroke-width="1.2"/>`;if(k%3===0)pul+=`<circle class="pulse" r="4" fill="#ff4f00"><animateMotion dur="${(2.2+((k*37)%17)/10).toFixed(1)}s" begin="${((k*53)%30)/10}s" repeatCount="indefinite"><mpath href="#p${k}"/></animateMotion></circle>`;k++}))});
 const rr=narrow?9:13;
 const nodes=cols.map((c,i)=>c.pts.map((p,j)=>{const hot=i===cols.length-1||(i===1&&j===2);return`<circle cx="${p[0]}" cy="${p[1]}" r="${rr+4}" fill="#0c0c0d"/><circle cx="${p[0]}" cy="${p[1]}" r="${rr}" fill="${hot?'#ff4f00':'#1d1e21'}" stroke="${hot?'#ff4f00':'#8b8e96'}" stroke-width="2"/><circle cx="${p[0]-rr*.3}" cy="${p[1]-rr*.3}" r="${rr*.28}" fill="#fff" opacity="${hot?.55:.18}"/>`}).join('')).join('');
 const labs=cols.map((c,i)=>`<text x="${c.x}" y="16" text-anchor="${i===0?'start':i===cols.length-1?'end':'middle'}" dx="${i===0?-rr:i===cols.length-1?rr:0}" fill="${i===cols.length-1?'#ff4f00':'#ecedef'}" font-size="${narrow?13:15}" font-weight="600">${esc(c.name)}</text>`).join('');
 s.innerHTML=`${e}${pul}${nodes}${labs}`;
};
const ro=new ResizeObserver(draw);ro.observe(s);

/* join form */
const f=document.getElementById('form'),fn=document.getElementById('f-name'),fe=document.getElementById('f-email'),fy=document.getElementById('f-year'),err=document.getElementById('err'),done=document.getElementById('done');
f.addEventListener('submit',ev=>{
 ev.preventDefault();
 const name=fn.value.trim(),email=fe.value.trim();
 const ints=[...f.querySelectorAll('input[name=i]:checked')].map(i=>i.value);
 if(!name){err.textContent='Please enter your name.';fn.focus();return}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';fe.focus();return}
 err.textContent='';
 try{localStorage.setItem('aiclub-signup',JSON.stringify({name,email,year:fy.value,ints,at:new Date().toISOString()}))}catch(x){}
 done.style.display='block';
 done.innerHTML=`<b>Thanks, ${esc(name.split(' ')[0])}!</b> Your details are saved in this browser only. This demo form isn't connected to a sign-up service yet, so the club hasn't received them.`;
});
}
