// Terra Atölye - duyuru verileri
// tur: Duyuru, Fırsat veya Kampanya
// Not: Admin panelinden eklenen duyurular bu listeye eklenecek şekilde tasarlanmıştır (sunucu kodu yoktur).
const DUYURULAR = [
  {
    id: 1, tur: 'Duyuru', tarih: '2026-11-24',
    baslik: 'Kış dönemi seramik kursu kayıtları başladı',
    ozet: 'Başlangıç ve ileri seviye çömlek kursları için kontenjanlar sınırlı.',
    icerik: 'Kış dönemi seramik kurslarımız 7 Aralık’ta başlıyor. Başlangıç seviyesinde çark kullanımı, ileri seviyede sır teknikleri anlatılacak. Kontenjan her grup için 10 kişiyle sınırlıdır. Kurs programı ve kayıt formu ekte yer almaktadır.',
    ekler: [{ tur: 'PDF', ad: 'kurs-programi.pdf', dosya: 'dosyalar/kurs-programi.pdf' }, { tur: 'Word', ad: 'kayit-formu.docx', dosya: 'dosyalar/kayit-formu.docx' }],
    resim: 'images/duyuru-1.jpeg'
  },
  {
    id: 2, tur: 'Duyuru', tarih: '2026-11-18',
    baslik: 'Yeni koleksiyon: Toprak Tonları kupa serisi',
    ozet: 'El yapımı, her biri tek parça kupalar mağazamızda.',
    icerik: 'Toprak Tonları serisi, doğal sırlarla pişirilmiş el yapımı kupalardan oluşuyor. Her kupa tek tek şekillendirildiği için birbirinden küçük farklar taşır. Seri sınırlı sayıda üretilmiştir.',
    ekler: [{ tur: 'Resim', ad: 'toprak-tonlari-seri.jpg', dosya: 'images/duyuru-2.jpeg' }],
    resim: 'images/duyuru-2.jpeg'
  },
  {
    id: 3, tur: 'Duyuru', tarih: '2026-11-10',
    baslik: 'Yeni yıl seramik sergisine davetlisiniz',
    ozet: 'Atölye öğrencilerinin eserleri 20-31 Aralık tarihlerinde sergilenecek.',
    icerik: 'Bu yıl atölyemizde üretilen öğrenci eserleri 20-31 Aralık tarihleri arasında Terra Atölye mağaza katında sergilenecek. Giriş ücretsizdir. Açılış 20 Aralık saat 18.00’de yapılacaktır.',
    ekler: [{ tur: 'PDF', ad: 'sergi-davetiyesi.pdf', dosya: 'dosyalar/sergi-davetiyesi.pdf' }],
    resim: 'images/duyuru-3.jpeg'
  },
  {
    id: 4, tur: 'Fırsat', tarih: '2026-11-03',
    baslik: 'Hafta sonu çocuk çamur atölyesi',
    ozet: '7-12 yaş için cumartesi günleri ücretsiz tanışma seansı.',
    icerik: 'Cumartesi günleri saat 11.00’de çocuklar için çamur atölyesi düzenliyoruz. Tüm malzemeler atölyemiz tarafından sağlanır. Katılmak için veli onay formunu doldurmanız yeterlidir.',
    ekler: [{ tur: 'Word', ad: 'veli-onay-formu.docx', dosya: 'dosyalar/veli-onay-formu.docx' }],
    resim: 'images/duyuru-4.jpeg'
  },
  {
    id: 5, tur: 'Kampanya', tarih: '2026-10-26',
    baslik: 'Sonbahar indirimi: seçili ürünlerde %15',
    ozet: 'Vazo ve dekor ürünlerinde indirim 30 Kasım’a kadar sürüyor.',
    icerik: 'Mağazamızdaki seçili vazo ve dekor ürünlerinde 30 Kasım’a kadar %15 indirim uygulanacaktır. İndirim atölye mağazasında geçerlidir.',
    ekler: [{ tur: 'Resim', ad: 'sonbahar-indirimi.jpg', dosya: 'images/duyuru-5.jpeg' }],
    resim: 'images/duyuru-5.jpeg'
  },
  {
    id: 6, tur: 'Duyuru', tarih: '2026-10-12',
    baslik: 'Atölye çalışma saatleri güncellendi',
    ozet: 'Hafta içi 10.00-19.00, cumartesi 10.00-17.00 açığız.',
    icerik: 'Atölye ve mağazamız hafta içi 10.00-19.00, cumartesi 10.00-17.00 saatleri arasında hizmet verecektir. Pazar günleri kapalıyız.',
    ekler: [],
    resim: 'images/duyuru-6.jpeg'
  }
];

function tarihYaz(t) {
  return new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// En yeniden en eskiye sıralar; limit verilirse sadece o kadarını gösterir
function renderDuyurular(hedefId, limit) {
  const hedef = document.getElementById(hedefId);
  if (!hedef) return;
  const liste = DUYURULAR.slice().sort((a, b) => new Date(b.tarih) - new Date(a.tarih)).slice(0, limit || DUYURULAR.length);
  hedef.innerHTML = liste.map(d => `
    <div class="col-lg-4 col-md-6">
      <article class="card h-100 duyuru-kart border-0 shadow-sm">
        <img src="${d.resim}" class="card-img-top" alt="${d.baslik}">
        <div class="card-body d-flex flex-column">
          <p class="small text-primary mb-1"><span class="badge duyuru-tur">${d.tur}</span> ${tarihYaz(d.tarih)}</p>
          <h3 class="fs-5">${d.baslik}</h3>
          <p class="mb-3">${d.ozet}</p>
          <button type="button" class="btn btn-dark btn-sm stretched-link mt-auto align-self-start" data-bs-toggle="modal"
            data-bs-target="#duyuruModal" data-duyuru-id="${d.id}">Ayrıntıları gör</button>
        </div>
      </article>
    </div>`).join('');
}

// Modal açılırken seçilen duyurunun bilgilerini doldurur
document.addEventListener('show.bs.modal', function (e) {
  if (e.target.id !== 'duyuruModal' || !e.relatedTarget) return;
  const d = DUYURULAR.find(x => x.id === Number(e.relatedTarget.dataset.duyuruId));
  if (!d) return;
  document.getElementById('duyuruBaslik').textContent = d.baslik;
  document.getElementById('duyuruTarih').textContent = tarihYaz(d.tarih);
  document.getElementById('duyuruIcerik').textContent = d.icerik;
  // Ekli dosyalar (PDF, Word, resim) varsa indirilebilir bağlantı olarak listele
  document.getElementById('duyuruEkler').innerHTML = d.ekler.length
    ? '<h3 class="fs-6 mt-3">Ekler</h3><ul class="list-unstyled mb-0">' +
      d.ekler.map(e => `<li><span class="badge text-bg-light border">${e.tur}</span> <a href="${e.dosya}" target="_blank" rel="noopener">${e.ad}</a></li>`).join('') + '</ul>'
    : '';
  const resim = document.getElementById('duyuruResim');
  resim.src = d.resim;
  resim.alt = d.baslik;
});
