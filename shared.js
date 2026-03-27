/* shared.js — CET138 Portfolio — Nirvendra Sunar */
(function(){
  // ── Cursor
  const cur=document.getElementById('cursor'),trail=document.getElementById('cursor-trail');
  if(cur&&trail){
    let mx=0,my=0,tx=0,ty=0,ready=false;
    document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';if(!ready){ready=true;cur.style.opacity='1';trail.style.opacity='1';tx=mx;ty=my;}});
    (function loop(){tx+=(mx-tx)*.15;ty+=(my-ty)*.15;trail.style.left=tx+'px';trail.style.top=ty+'px';requestAnimationFrame(loop);})();
    document.querySelectorAll('a,button,[onclick]').forEach(el=>{
      el.addEventListener('mouseenter',()=>{cur.style.transform='translate(-50%,-50%) scale(2.5)';cur.style.background='rgba(99,179,237,.5)';trail.style.opacity='0';});
      el.addEventListener('mouseleave',()=>{cur.style.transform='translate(-50%,-50%) scale(1)';cur.style.background='var(--accent)';trail.style.opacity='1';});
    });
  }
  // ── Back to top
  const btt=document.getElementById('btt');
  if(btt){window.addEventListener('scroll',()=>btt.classList.toggle('show',pageYOffset>400));}
  // ── Reveal on scroll
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');e.target.querySelectorAll('.skill-fill').forEach(b=>{b.style.width=b.dataset.width+'%';});}
  }),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  // ── Code copy
  window.copyCode=function(btn){
    const pre=btn.closest('.code-block').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText).then(()=>{
      const o=btn.textContent;btn.textContent='Copied!';btn.style.color='var(--accent3)';
      setTimeout(()=>{btn.textContent=o;btn.style.color='';},1500);
    });
  };
  // ── Hamburger
  const ham=document.getElementById('navHam'),mob=document.getElementById('navMobile');
  if(ham&&mob){
    ham.addEventListener('click',()=>{ham.classList.toggle('open');mob.classList.toggle('open');});
    mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ham.classList.remove('open');mob.classList.remove('open');}));
  }

  // ── Assignment Modal
  const MODAL_HTML=`
  <div class="modal-overlay" id="assignModal">
    <div class="modal-box">
      <button class="modal-close" id="modalClose">✕</button>
      <div class="modal-tag">Assessment Brief</div>
      <h2 class="modal-title">CET138 <em>Assignment 1</em></h2>
      <p class="modal-subtitle">Full Stack Development — ePortfolio</p>
      <div class="modal-worth">⚡ Worth 30% of overall module mark</div>
      <div class="modal-section">
        <div class="modal-section-title">Scenario</div>
        <p>You are about to graduate and have started applying for junior full stack developer positions. As part of the application process, many companies have asked for a portfolio demonstrating your skills in the subject.</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Task 1 — ePortfolio</div>
        <p>Using the Canvas VLE, create a portfolio to showcase your understanding of the topics in this module. Your portfolio must include the following 5 sections:</p>
        <ul class="modal-tasks">
          <li>What is Full Stack Development?</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>Bootstrap Framework</li>
          <li>JavaScript</li>
        </ul>
        <p>For each section, include a demonstration of your understanding — where possible a link to a working example with an explanation of how it works or what it demonstrates.</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Submission Requirements</div>
        <p>Submit an accessible public link to your ePortfolio. Do not modify files after the submission deadline — doing so will invalidate your submission.</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Grading Bands (per section × 5 sections)</div>
        <div class="modal-grade-grid">
          <div class="modal-grade-col"><span class="grade-band">Excellent</span><span class="grade-range">16–20</span><span class="grade-desc">Full understanding, thorough &amp; complete evidence</span></div>
          <div class="modal-grade-col"><span class="grade-band">Very Good</span><span class="grade-range">11–15</span><span class="grade-desc">Solid understanding with minor gaps</span></div>
          <div class="modal-grade-col"><span class="grade-band">Good</span><span class="grade-range">6–10</span><span class="grade-desc">Partial understanding, evidence lacking</span></div>
          <div class="modal-grade-col"><span class="grade-band">Minimal</span><span class="grade-range">1–5</span><span class="grade-desc">Below required level</span></div>
          <div class="modal-grade-col"><span class="grade-band">None</span><span class="grade-range">0</span><span class="grade-desc">No evidence provided</span></div>
        </div>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend',MODAL_HTML);
  const overlay=document.getElementById('assignModal');
  const closeBtn=document.getElementById('modalClose');
  const badge=document.querySelector('.nav-badge');
  if(badge) badge.addEventListener('click',()=>overlay.classList.add('open'));
  closeBtn.addEventListener('click',()=>overlay.classList.remove('open'));
  overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('open');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')overlay.classList.remove('open');});
})();
