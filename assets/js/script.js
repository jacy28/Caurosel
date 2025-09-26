    // Auto-play every 3 seconds and pause on hover
    const carouselElement = document.querySelector('#vibrantCarousel');
    const carousel = new bootstrap.Carousel(carouselElement, {
      interval: 2000,
      pause: 'hover'
    });