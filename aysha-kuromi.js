/* ── EXPAND/COLLAPSE ── */
function toggleX(el){
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.xcard.open').forEach(c => c.classList.remove('open'));
  if(!wasOpen) el.classList.add('open');
}


const gripsData = [
  {
    id:'torcida', name:'Pegada Torcida', diff:1,
    desc:'A mais fácil para iniciar, mas a que mais estressa o ombro. Use para aprender, depois migre para outras.',
    svg: `<img src="imagens-aysha/torcida.png" alt="Pegada Torcida" >`
  },
  {
    id:'copo-cheio', name:'Copo Cheio', diff:2,
    desc:'As duas mãos com a palma voltada para a barra (supinação). Mais segura para o ombro, pede mais força.',
    svg: `<img src="imagens-aysha/copo_cheio.png" alt="Copo Cheio" >`
  },
  {
    id:'copo-vazio', name:'Copo Vazio', diff:3,
    desc:'Uma mão em pronação, a outra em supinação — opostos que criam um par de forças muito eficiente para a Aysha.',
    svg: `<img src="imagens-aysha/copo_vazio.png" alt="Copo Vazio" >`
  },
  {
    id:'cotovelo', name:'Pegada Cotovelo', diff:4,
    desc:'Antebraço apoiado na barra dá base extra. Variação avançada que oferece mais estabilidade no início da aprendizagem.',
    svg: `<img src="imagens-aysha/cotovelo.png" alt="Pegada Cotovelo" >`
  }
];

const gc = document.getElementById('grips-container');
gc.innerHTML = gripsData.map(g=>`
  <div class="gcard">
    ${g.svg}
    <h3>${g.name}</h3>
    <p>${g.desc}</p>
    <div class="difbar">${[1,2,3,4].map(i=>`<i class="${i<=g.diff?'on':''}"></i>`).join('')}</div>
  </div>`).join('');

/* ── NAV RAIL ── */
const slides = [...document.querySelectorAll('.slide')];
const total = slides.length;
document.getElementById('ctot').textContent = String(total).padStart(2,'0');
const rail = document.querySelector('.rail');
slides.forEach((sl,i)=>{
  const b = document.createElement('button');
  b.innerHTML = '<span class="rdot"></span>';
  b.setAttribute('aria-label','Slide '+(i+1));
  b.onclick = ()=> sl.scrollIntoView();
  rail.appendChild(b);
});
const railBtns = [...rail.querySelectorAll('button')];
const cnum = document.getElementById('cnum');
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      const i = slides.indexOf(e.target);
      cnum.textContent = String(i+1).padStart(2,'0');
      railBtns.forEach((b,j)=> b.setAttribute('aria-current', j===i?'true':'false'));
    }
  });
},{threshold: window.innerWidth < 768 ? 0.15 : 0.55});
slides.forEach(s=>io.observe(s));

function current(){
  let idx=0, min=Infinity;
  slides.forEach((s,i)=>{ const d=Math.abs(s.getBoundingClientRect().top); if(d<min){min=d;idx=i;} });
  return idx;
}
window.addEventListener('keydown',e=>{
  if([' ','ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();slides[Math.min(total-1,current()+1)].scrollIntoView();}
  if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();slides[Math.max(0,current()-1)].scrollIntoView();}
});
