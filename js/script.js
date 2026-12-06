// Terra Atölye - tüm sayfalarda ortak kodlar

// Sayfa aşağı kaydırılınca üst menüye "sticky" görünümü ver
var header = document.getElementById('header');
window.addEventListener('scroll', function () {
  var asagida = window.scrollY > 1;
  header.classList.toggle('sticky', asagida);
  header.classList.toggle('border-bottom', !asagida);
});

// Sayfa yüklenince yükleme animasyonunu gizle
window.addEventListener('load', function () {
  var p = document.querySelector('.preloader');
  if (p) { p.style.display = 'none'; }
});
