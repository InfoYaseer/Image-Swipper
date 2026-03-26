var swiper = new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween: 30,
  grabCursor: true,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: { slidesPerView: 1 },
    700: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

const container = document.querySelector('.card-wrapper');

container.addEventListener('mouseenter', () => {
  swiper.autoplay.stop();
});

container.addEventListener('mouseleave', () => {
  swiper.autoplay.start();
});