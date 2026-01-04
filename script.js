// Typing effect
(function(){
  const phrases=["Web Developer","Web Designer","Programmer"];
  const el=document.getElementById('typing');let pi=0,ci=0,deleting=false;
  function tick(){const txt=phrases[pi];if(!deleting){ci++;el.textContent=txt.substring(0,ci);if(ci===txt.length){deleting=true;setTimeout(tick,1200);return;}setTimeout(tick,90);}else{ci--;el.textContent=txt.substring(0,ci);if(ci===0){deleting=false;pi=(pi+1)%phrases.length;setTimeout(tick,400);return;}setTimeout(tick,40);}} setTimeout(tick,500);
})();

// Reveal scroll
function revealOnScroll(){document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top < window.innerHeight-100) el.classList.add('active');});}
window.addEventListener('scroll',revealOnScroll);
window.addEventListener('load',revealOnScroll);

// Hamburger
(function(){
  const btn=document.getElementById('hambtn');
  const mobile=document.getElementById('mobileNav');
  btn.addEventListener('click',()=>{
    const open=btn.classList.toggle('open');
    mobile.classList.toggle('show',open);
  });
  mobile.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click',()=>{
      mobile.classList.remove('show');
      btn.classList.remove('open');
    });
  });
})();

// Scroll highlight
const navLinks=document.querySelectorAll('nav ul li a');
function highlight(){const fromTop=window.scrollY+120;navLinks.forEach(link=>{const id=link.getAttribute('href');if(!id||!id.startsWith('#'))return;const sec=document.querySelector(id);if(!sec)return;if(sec.offsetTop<=fromTop && sec.offsetTop+sec.offsetHeight>fromTop){link.classList.add('active');}else link.classList.remove('active');});}
window.addEventListener('scroll',highlight);
window.addEventListener('load',highlight);

// Contact demo
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();alert('Message sent (demo).');e.target.reset();});
