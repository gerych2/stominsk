// Мобильное меню
var burger = document.querySelector('.burger');
var nav = document.querySelector('.nav');
if (burger && nav) {
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Карта подгружается только по нажатию: без этого Яндекс ставит свои cookie каждому посетителю
var mapBtn = document.querySelector('.map button');
if (mapBtn) {
  mapBtn.addEventListener('click', function () {
    var box = mapBtn.parentNode;
    var f = document.createElement('iframe');
    f.src = box.getAttribute('data-src');
    f.title = 'Карта: СТО на ул. Уручской, 23/19';
    f.loading = 'lazy';
    f.allowFullscreen = true;
    box.innerHTML = '';
    box.style.padding = '0';
    box.appendChild(f);
  });
}
