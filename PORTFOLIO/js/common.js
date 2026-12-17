const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}
}),{threshold:.15});
document.querySelectorAll('.appear').forEach((el,i)=>{
  el.style.transitionDelay=(i%3)*0.06+'s';io.observe(el);
});

document.getElementById('toTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
