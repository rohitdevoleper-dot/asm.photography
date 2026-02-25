// Simple lightbox for the gallery
document.addEventListener('DOMContentLoaded', function(){
  const figures = Array.from(document.querySelectorAll('.grid figure'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('.lb-content img');
  const lbCaption = lightbox.querySelector('.lb-caption');
  const closeBtn = lightbox.querySelector('.lb-close');
  const prevBtn = lightbox.querySelector('.lb-prev');
  const nextBtn = lightbox.querySelector('.lb-next');
  let idx = 0;

  function open(i){
    const fig = figures[i];
    const img = fig.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbCaption.textContent = fig.querySelector('figcaption')?.textContent || '';
    idx = i;
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function close(){
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  function next(){ open((idx + 1) % figures.length); }
  function prev(){ open((idx - 1 + figures.length) % figures.length); }

  figures.forEach((f,i)=> f.addEventListener('click', ()=> open(i)));
  closeBtn.addEventListener('click', close);
  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  document.addEventListener('keydown', function(e){
    if (lightbox.getAttribute('aria-hidden') === 'false'){
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    }
  });
});
