/* ================= SYSTEM LOGIC ================= */
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initScrollTop();
  initMarketWidget();
});

// --- Slider Hero ---
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');
  
  if(!slides.length) return;

  let currentSlide = 0;
  const totalSlides = slides.length;
  let slideInterval;

  // Dots creation
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.dot');

  function update() {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function next() {
    currentSlide = (currentSlide + 1) % totalSlides;
    update();
  }

  function prev() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    update();
  }

  function goToSlide(index) {
    currentSlide = index;
    update();
    resetTimer();
  }

  function resetTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(next, 5000);
  }

  if(nextBtn) nextBtn.addEventListener('click', () => { next(); resetTimer(); });
  if(prevBtn) prevBtn.addEventListener('click', () => { prev(); resetTimer(); });

  resetTimer();
}

// --- Scroll Top ---
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if(!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 400 ? 'all' : 'none';
  });
  btn.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
}

// --- Widget Mercado ---
function initMarketWidget() {
  const list = document.getElementById('marketList');
  if (!list) return;

  const data = {
    negociadas: [
      { n: 'PETR4', v: '43,20', c: '+2.1%' },
      { n: 'VALE3', v: '65,10', c: '-0.5%' },
      { n: 'ITUB4', v: '34,80', c: '+1.2%' }
    ],
    altas: [
      { n: 'MGLU3', v: '2,90', c: '+5.4%' },
      { n: 'CASH3', v: '7,15', c: '+12.5%' },
      { n: 'HAPV3', v: '4,22', c: '+3.1%' }
    ]
  };

  function render(type) {
    list.innerHTML = (data[type] || []).map(i => `
      <div class="market-row">
        <strong style="color:#fff">${i.n}</strong>
        <div style="text-align:right">
          <span style="color:#ccc; display:block">${i.v}</span>
          <span style="color:${i.c.includes('+')?'#4ade80':'#ef4444'}">${i.c}</span>
        </div>
      </div>
    `).join('');
  }

  document.querySelectorAll('.tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      render(btn.dataset.tab);
    });
  });

  render('negociadas');
}