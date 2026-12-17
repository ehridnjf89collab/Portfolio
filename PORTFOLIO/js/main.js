// 메인 : 히어로 그래픽 마우스 패럴랙스
const art=document.querySelector('.hero-ring');
addEventListener('mousemove',e=>{
  if(!art||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const x=(e.clientX/innerWidth-.5)*20,y=(e.clientY/innerHeight-.5)*20;
  art.style.translate=`${x}px ${y}px`;
});

// 큰 제목을 단어별로 감싸서 아래에서 올라오게 함
function splitWords(h,base){
  const nodes=[...h.childNodes];h.textContent='';let i=0;
  nodes.forEach(n=>{
    if(n.nodeType===3){
      n.textContent.split(/(\s+)/).forEach(t=>{
        if(!t.trim()){h.append(' ');return}
        const w=document.createElement('span');w.className='title-word';
        const s=document.createElement('span');s.textContent=t;s.style.transitionDelay=(base+i++*0.08)+'s';
        w.append(s);h.append(w);
      });
    }else h.append(n.cloneNode(true));
  });
}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){
  // 스크롤하면 나타나는 섹션 제목
  document.querySelectorAll('.about h2,.projects h2,.details h2,.process h2,.contact h2').forEach(h=>splitWords(h,0));
  // 히어로 제목은 페이지가 열리면 바로 올라옴
  document.querySelectorAll('.hero h1,.hero h2').forEach((h,k)=>{
    h.classList.remove('hero-appear');splitWords(h,.1+k*.35);
    requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('visible')));
  });
  // 히어로 링 : 스크롤하면 살짝 느리게 따라 올라감
  addEventListener('scroll',()=>{
    if(!art||scrollY>innerHeight*1.2)return;
    art.style.top=`calc(50% + ${scrollY*.15}px)`;
  },{passive:true});
}

// 버튼 자석 효과 : 마우스 쪽으로 살짝 끌려옴
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calm){
  document.querySelectorAll('.site-button,.top-button').forEach(btn=>{
    btn.addEventListener('mousemove',e=>{
      const r=btn.getBoundingClientRect();
      const x=(e.clientX-r.left-r.width/2)*.3,y=(e.clientY-r.top-r.height/2)*.5;
      btn.style.translate=`${x}px ${y}px`;
    });
    btn.addEventListener('mouseleave',()=>{btn.style.translate='0 0'});
  });
}
