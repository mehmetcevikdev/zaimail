//! icerisinde a olan linklerin sayfayi yenilemesini engelleyen code
const aTags = document.querySelectorAll('a');

aTags.forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href && href.includes('#')) {
      e.preventDefault();
    }
  });
});

//! ***********

const tabLinks = [
  document.querySelector('.link1'),
  document.querySelector('.link2'),
  document.querySelector('.link3'),
  document.querySelector('.link4'),
];

tabLinks.forEach((tabLink) => {
  tabLink.addEventListener('click', () => {
    tabLinks.forEach((link) => {
      link.classList.remove('active');
    });

    tabLink.classList.add('active');
  });
});

const tabContents = [
  document.querySelector('.content1'),
  document.querySelector('.content2'),
  document.querySelector('.content3'),
  document.querySelector('.content4'),
];

tabLinks.forEach((tabLink, i) => {
  tabLink.addEventListener('click', () => {
    tabContents.forEach((content) => {
      content.classList.remove('active');
    });

    tabContents[i].classList.add('active');
  });
});

const caseTabLinks = document.querySelectorAll('.case-main-tab-link-wrapper');
const caseTabDetails = document.querySelectorAll('.case-tab-content-wrapper');
const caseTabContents = document.querySelectorAll('.case-tab-content-wrap');
const caseSmallShape = document.getElementsByClassName('case-small-shape');

/* caseTabLinks.forEach((caseTabLink) => {
  caseTabLink.addEventListener('click', () => {
    caseTabLinks.forEach((caseTabRemove) => {
      caseTabRemove.classList.remove('active');
    });
    caseTabLink.classList.add('active');
  });
}); */

caseTabLinks.forEach((caseTabLink) => {
  caseTabLink.addEventListener('click', () => {
    caseTabLinks.forEach((caseTabRemove) => {
      caseTabRemove.classList.remove('active');
    });
    caseTabLink.classList.add('active');
    // Aşağıdaki satırı ekleyerek, geçiş efektini tetikleyebiliriz.
    caseTabDetails.forEach((caseDetail) => {
      caseDetail.style.maxHeight = 0;
    });
    const contentWrapper = caseTabLink.querySelector('.case-tab-content-wrapper');
    contentWrapper.style.maxHeight = contentWrapper.scrollHeight + "px";
  });
});


caseTabLinks.forEach((caseTabLink, i) => {
  caseTabLink.addEventListener('click', () => {
    caseTabContents.forEach((caseTabContent) => {
      caseTabContent.classList.remove('active');
    });
    caseTabContents[i].classList.add('active');
  });
});

//! chatgpt
caseTabLinks.forEach((caseTabLink, i) => {
  caseTabLink.addEventListener('click', () => {
    // Şekillerin boyutunu ayarla
    const heightPer = (i + 1) * 25; // Yüksekliği belirle
    const caseBigShapeHeight = 611; // case-big-shape'in yüksekliği

    caseSmallShape[0].style.height = heightPer + '%'; // İlk small shape'e yükseklik ayarla
    caseSmallShape[0].style.top =
      caseBigShapeHeight - (caseBigShapeHeight * heightPer) / 100 + 'px'; // İlk small shape'in üst konumunu ayarla

    // Diğer tabları sıfırla
    for (let j = 1; j < caseTabLinks.length; j++) {
      if (j !== i) {
        caseSmallShape[j].style.height = '25%';
        caseSmallShape[j].style.top = '0px';
      }
    }
  });
});

//! chatgpt
document.addEventListener('DOMContentLoaded', function () {
  // Swiper'ı başlattığın yer (Eğer daha önce başlattıysan bu değişkeni kullan)
  const swiper = new Swiper('.mySwiperThree', {
    // Mevcut swiper ayarların burada kalmalı
    navigation: {
      nextEl: '.blog-slider-right-arrow-wrapper',
      prevEl: '.blog-slider-left-arrow-wrapper',
    },
    // Breakpoints ile mobilde farklı görünümler sağlayabilirsin
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });

  const smallShape = document.querySelector('.blog-small-shape');

  function updateProgressBar() {
    // Toplam slide sayısı (Görünen slide'ları çıkararak gerçek ilerleme aralığını buluruz)
    const totalSlides = swiper.slides.length;
    const slidesPerView = swiper.params.slidesPerView;
    
    // Aktif index (0'dan başlar)
    const currentIndex = swiper.realIndex;
    
    // İlerleme yüzdesini hesapla: (Mevcut / (Toplam - Görünür))
    // Son slide'a gelindiğinde %100 olması için payda kısmında görünür slide'ı çıkarıyoruz
    let progress;
    if (totalSlides <= slidesPerView) {
      progress = 100;
    } else {
      progress = ((currentIndex) / (totalSlides - slidesPerView)) * 100;
    }

    // Başlangıç genişliğini %25 yapmak istiyorsan alt sınırı belirleyebilirsin
    const finalWidth = Math.max(25, progress); 
    smallShape.style.width = finalWidth + '%';
  }

  // Slide her değiştiğinde çubuğu güncelle
  swiper.on('slideChange', updateProgressBar);

  // Sayfa yüklendiğinde ilk durumu ayarla
  updateProgressBar();
});


// Burger checkbox'ını ve menü kapsayıcısını seçiyoruz
  // Gerekli elementleri seçiyoruz
const burgerInput = document.getElementById('burger');
const navOverlay = document.querySelector('.mobile-nav-overlay');
const menuButton = document.querySelector('.menu-button'); // Tıklama kontrolü için butonu da seçtik

// 1. Checkbox'ın durumu değiştiğinde çalışacak fonksiyon (Senin kodun)
burgerInput.addEventListener('change', function() {
  if(this.checked) {
    // Butona tıklandı (X oldu), menüyü göster
    navOverlay.classList.add('active');
  } else {
    // Butona tekrar tıklandı (Burger oldu), menüyü gizle
    navOverlay.classList.remove('active');
  }
});

// 2. Ekranın boş bir yerine tıklandığında menüyü kapatma (Bahsettiğin komut)
document.addEventListener('click', function(event) {
  // Eğer menü açıksa (checked) VE tıklanan yer menünün içi değilse VE tıklanan yer burger butonu değilse:
  if (
    burgerInput.checked && 
    !navOverlay.contains(event.target) && 
    !menuButton.contains(event.target)
  ) {
    // Menüyü gizle
    navOverlay.classList.remove('active');
    // X işaretini tekrar burger (3 çizgi) haline döndür
    burgerInput.checked = false; 
  }
});
  