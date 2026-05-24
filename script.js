function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

(function() {
  var track = document.querySelector('.slideshow-track');
  if (!track) return;
  var slides = track.querySelectorAll('.slide');
  var dotsHtml = '';
  for (var i = 0; i < slides.length; i++) {
    dotsHtml += '<button class="slide-dot' + (i === 0 ? ' active' : '') + '" data-index="' + i + '"></button>';
  }
  document.querySelector('.slide-dots').innerHTML = dotsHtml;

  var current = 0;
  slides[0].classList.add('active');

  function show(index) {
    slides[current].classList.remove('active');
    document.querySelectorAll('.slide-dot')[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    document.querySelectorAll('.slide-dot')[current].classList.add('active');
  }

  document.querySelector('.slide-prev').addEventListener('click', function() {
    show((current - 1 + slides.length) % slides.length);
  });

  document.querySelector('.slide-next').addEventListener('click', function() {
    show((current + 1) % slides.length);
  });

  document.querySelector('.slide-dots').addEventListener('click', function(e) {
    if (e.target.classList.contains('slide-dot')) {
      show(parseInt(e.target.getAttribute('data-index')));
    }
  });
})();
