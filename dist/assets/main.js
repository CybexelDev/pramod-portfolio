'use strict';
document.documentElement.classList.add('js');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const menu = $('#menuToggle'), nav = $('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const partners=[
 ['KELTRON','Electronics & technical services','Technology, electronics and industrial business opportunities.'],
 ['Tenderwood Technologies Pvt Ltd','Technology solutions','Strategic business development across technology markets.'],
 ['Portfolio business group','Business partnerships','Collaboration across enterprise and business networks.'],
 ['ASCO Directing Pvt Ltd','Business services','Commercial strategy and long-term business development.'],
 ['Cybexel Technologies & N-ME App','Digital technology','Digital platforms, technology services and enterprise solutions.'],
 ['WA-RPC','Strategic partnership','Collaborative business opportunities and strategic engagement.']
];
$('#partnerCards').innerHTML=partners.map((p,i)=>`<article class="partner-card"><span class="card-num">0${i+1}</span><h3>${p[0]}</h3><small>${p[1]}</small><p>${p[2]}</p></article>`).join('');
const gallery=[
 ['Executive meeting',[20,1579,189,114],6,3],
 ['Business discussion',[217,1580,90,53],3,1],
 ['Industrial facility',[315,1580,91,53],3,1],
 ['Infrastructure and architecture',[217,1642,189,51],6,2],
 ['Transport infrastructure',[20,1702,89,53],3,1],
 ['Port and container logistics',[118,1702,155,53],5,1],
 ['Boardroom',[282,1702,124,114],4,3],
 ['Industrial technology',[20,1763,89,53],3,2],
 ['Manufacturing operations',[118,1763,59,53],2,2],
 ['Global markets',[185,1763,89,53],3,2]
];
const grid=$('#galleryGrid');
gallery.forEach((g,i)=>{const button=document.createElement('button');button.className='gallery-tile';button.setAttribute('aria-label','View '+g[0]);button.style.gridColumn='span '+g[2];button.style.gridRow='span '+g[3];const img=document.createElement('div');img.className='sprite';img.dataset.crop=g[1].join(',');button.append(img);button.addEventListener('click',()=>showGallery(i));grid.append(button);});
function crop(el){const vals=el.dataset.crop.split(',').map(Number),[x,y,w,h]=vals;const bw=el.clientWidth,bh=el.clientHeight;if(!bw||!bh)return;const scale=Math.max(bw/w,bh/h);el.style.backgroundSize=`${425*scale}px ${2048*scale}px`;el.style.backgroundPosition=`${-x*scale+(bw-w*scale)/2}px ${-y*scale+(bh-h*scale)/2}px`;}
const ro=new ResizeObserver(entries=>entries.forEach(e=>crop(e.target)));
$$('[data-crop]').forEach(el=>{ro.observe(el);crop(el)});
const dialog=$('#galleryDialog'), lightbox=$('#lightboxImage');let active=0;
function showGallery(index){active=(index+gallery.length)%gallery.length;const [title,rect]=gallery[active];lightbox.dataset.crop=rect.join(',');lightbox.setAttribute('aria-label',title);$('#galleryCaption').textContent=`${title} · ${active+1} of ${gallery.length}`;if(!dialog.open)dialog.showModal();const ratio=rect[2]/rect[3];lightbox.style.height=`min(65vh, ${Math.round(850/ratio)}px, calc((100vw - 32px) / ${ratio}))`;requestAnimationFrame(()=>crop(lightbox));}
$('#viewGallery').addEventListener('click',()=>showGallery(0));$('#closeGallery').addEventListener('click',()=>dialog.close());$('#galleryPrev').addEventListener('click',()=>showGallery(active-1));$('#galleryNext').addEventListener('click',()=>showGallery(active+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showGallery(active-1);if(e.key==='ArrowRight')showGallery(active+1);});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const enquiry=$('#enquiryDialog');$('#openEnquiry').addEventListener('click',()=>enquiry.showModal());$('#closeEnquiry').addEventListener('click',()=>enquiry.close());
$('#enquiryForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const body=`Name: ${f.get('name')}\nEmail: ${f.get('email')}\nArea of interest: ${f.get('topic')}\n\n${f.get('message')}`;try{await navigator.clipboard.writeText(body);$('#formStatus').textContent='Enquiry copied. You can paste it into your preferred contact channel.';}catch{const blob=new Blob([body],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='enquiry.txt';a.click();URL.revokeObjectURL(a.href);$('#formStatus').textContent='Enquiry downloaded as a text file.';}});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});$$('.reveal').forEach(el=>observer.observe(el));
const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){$$('.nav-links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}});},{rootMargin:'-20% 0px -60% 0px'});$$('main section[id]').forEach(s=>sectionObserver.observe(s));
