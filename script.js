const progress = document.getElementById('scrollProgress');
const nav = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`;}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();

// Full resume: opens in an accessible dialog and prints cleanly to PDF.
const resumeDialog=document.getElementById('resumeDialog');
function openResume(){resumeDialog.showModal();}
document.getElementById('openResume').addEventListener('click',openResume);
document.getElementById('openResumeHero').addEventListener('click',openResume);
document.getElementById('closeResume').addEventListener('click',()=>resumeDialog.close());
document.getElementById('closeResumeBottom').addEventListener('click',()=>resumeDialog.close());
document.getElementById('printResume').addEventListener('click',()=>window.print());

// Live project filters.
document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('active',b===btn));
  document.querySelectorAll('.project-card').forEach(card=>card.classList.toggle('is-hidden',btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter));
}));

// Project detail pop-ups.
const projectDialog=document.getElementById('projectDialog');
const detail=document.getElementById('projectDetail');
const projects={
 cnn:{title:'Breast Ultrasound Image Classifier',type:'Computer vision · Healthcare AI',body:'A deep-learning project using the Breast Ultrasound Images (BUSI) dataset to classify ultrasound images as benign or malignant. The workflow includes dataset preparation, image preprocessing, transfer learning with EfficientNetB0, fine-tuning and evaluation.',skills:['Python','TensorFlow','CNN','EfficientNetB0','BUSI dataset'],extra:'The project explores how computer vision can support research into medical-image analysis. Model predictions are experimental and are not a substitute for clinical diagnosis.',link:'https://github.com/Kanak-Pal/breast-cancer-cnn',linkText:'Explore the code on GitHub ↗'},
 flood:{title:'Flash-Flood Early Detection',type:'Smart India Hackathon 2026 · Team project',body:'A team innovation concept that combines environmental sensor inputs with an application to estimate flood risk across different lead times and communicate warnings to vulnerable communities through alerts.',skills:['IoT concept','Risk prediction','Community alerts','Problem solving'],extra:'Recognition: shortlisted in the top 100 at Smart India Hackathon 2026. The project received a ₹10,000 support grant from CRIEYA, MIT-ADT.',link:'',linkText:''},
 healmate:{title:'HealMate',type:'Generative AI · Healthcare application concept',body:'An AI-assisted healthcare application concept developed with Gemini 3 Pro. The idea explores how conversational AI can help people navigate health information through a more approachable interface.',skills:['Gemini 3 Pro','Generative AI','Healthcare product thinking'],extra:'A concept-stage project focused on exploring responsible and accessible AI-assisted experiences.',link:'',linkText:''}
};
document.querySelectorAll('.project-more').forEach(btn=>btn.addEventListener('click',()=>{const p=projects[btn.dataset.project];detail.innerHTML=`<p class="resume-overline">${p.type}</p><h2>${p.title}</h2><p>${p.body}</p><h3>Tools & themes</h3><div class="chips">${p.skills.map(x=>`<span>${x}</span>`).join('')}</div><p>${p.extra}</p>${p.link?`<p><a href="${p.link}" target="_blank" rel="noreferrer">${p.linkText}</a></p>`:''}`;projectDialog.showModal();}));
document.getElementById('closeProject').addEventListener('click',()=>projectDialog.close());
[resumeDialog,projectDialog].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));
