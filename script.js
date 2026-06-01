document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     Theme Toggle (Dark / Light Mode)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme ? savedTheme : (systemPrefersLight ? 'light' : 'dark');
  
  document.documentElement.setAttribute('data-theme', initialTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update leaflet map tiles if map is initialized
    updateMapTile();
  });


  /* ==========================================================================
     Navigation scroll styles & Scrollspy
     ========================================================================== */
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Header glass transition on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scrollspy: active nav link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });


  /* ==========================================================================
     Mobile Navigation Menu
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.getElementById('nav-links');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });


  /* ==========================================================================
     Hero Image Slider
     ========================================================================== */
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const sliderDotsContainer = document.getElementById('slider-dots');
  const sliderDots = document.querySelectorAll('#slider-dots .slider-dot');
  let currentSlideIndex = 0;
  let sliderInterval;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      sliderDots[i].classList.remove('active');
    });
    slides[index].classList.add('active');
    sliderDots[index].classList.add('active');
    currentSlideIndex = index;
  };

  const nextSlide = () => {
    let nextIndex = currentSlideIndex + 1;
    if (nextIndex >= slides.length) nextIndex = 0;
    showSlide(nextIndex);
  };

  const prevSlide = () => {
    let prevIndex = currentSlideIndex - 1;
    if (prevIndex < 0) prevIndex = slides.length - 1;
    showSlide(prevIndex);
  };

  // Click events
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetSliderInterval();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetSliderInterval();
  });

  sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetSliderInterval();
    });
  });

  // Autoplay
  const startSliderInterval = () => {
    sliderInterval = setInterval(nextSlide, 6000);
  };

  const resetSliderInterval = () => {
    clearInterval(sliderInterval);
    startSliderInterval();
  };

  startSliderInterval();


  /* ==========================================================================
     Menu Filter System
     ========================================================================== */
  const menuFilterBtns = document.querySelectorAll('#menu .filter-btn');
  const menuItemCards = document.querySelectorAll('.menu-item-card');

  menuFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on buttons
      menuFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      menuItemCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
          card.classList.add('show');
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });


  /* ==========================================================================
     Gallery Filter System & Lightbox Modal
     ========================================================================== */
  const galleryFilterBtns = document.querySelectorAll('#gallery .filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  // Filter photos
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.classList.remove('hide');
          item.classList.add('show');
        } else {
          item.classList.remove('show');
          item.classList.add('hide');
        }
      });
    });
  });

  // Lightbox functionality
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      const caption = item.getAttribute('data-caption');

      lightboxImg.setAttribute('src', src);
      lightboxCaption.textContent = caption;
      lightbox.classList.add('active');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    setTimeout(() => {
      lightboxImg.setAttribute('src', '');
      lightboxCaption.textContent = '';
    }, 300);
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });


  /* ==========================================================================
     Testimonials Slider
     ========================================================================== */
  const track = document.getElementById('testimonials-track');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialDots = document.querySelectorAll('#testimonials-dots .slider-dot');
  let currentTestimonialIndex = 0;
  let testimonialInterval;

  const showTestimonial = (index) => {
    track.style.transform = `translateX(-${index * 100}%)`;
    testimonialDots.forEach((dot, i) => {
      dot.classList.remove('active');
    });
    testimonialDots[index].classList.add('active');
    currentTestimonialIndex = index;
  };

  const nextTestimonial = () => {
    let nextIndex = currentTestimonialIndex + 1;
    if (nextIndex >= testimonialSlides.length) nextIndex = 0;
    showTestimonial(nextIndex);
  };

  testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showTestimonial(index);
      resetTestimonialInterval();
    });
  });

  const startTestimonialInterval = () => {
    testimonialInterval = setInterval(nextTestimonial, 8000);
  };

  const resetTestimonialInterval = () => {
    clearInterval(testimonialInterval);
    startTestimonialInterval();
  };

  startTestimonialInterval();


  /* ==========================================================================
     Leaflet Map Configuration
     ========================================================================== */
  let map;
  let tileLayer;

  const initMap = () => {
    // Initialize Leaflet map with standard coords
    map = L.map('map-element', { 
      scrollWheelZoom: false,
      zoomControl: false
    }).setView([12.9611, 77.5978], 15); // Akkithimana Halli, Shanti Nagar, Bengaluru
    
    // Add custom zoom controls at top right
    L.control.zoom({
      position: 'topright'
    }).addTo(map);

    updateMapTile();

    // Define gold custom marker icon
    const goldIcon = L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    // Add marker
    L.marker([12.9611, 77.5978], { icon: goldIcon }).addTo(map)
      .bindPopup(`
        <div style="font-family: 'Playfair Display', serif; text-align: center;">
          <h4 style="margin: 0 0 5px; color: #cda45e;">Elite Cafe</h4>
          <p style="margin: 0; font-family: sans-serif; font-size: 11px;">Akkithimana Halli, Shanti Nagar, Bengaluru</p>
        </div>
      `)
      .openPopup();
  };

  const updateMapTile = () => {
    if (!map) return;
    
    if (tileLayer) {
      map.removeLayer(tileLayer);
    }
    
    const theme = document.documentElement.getAttribute('data-theme');
    
    // Dynamic styling of map based on active theme
    // CartoDB Positron for light theme, CartoDB Dark Matter for dark theme
    const tileUrl = theme === 'light' 
      ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png' 
      : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
      
    tileLayer = L.tileLayer(tileUrl, {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    });
    
    tileLayer.addTo(map);
  };

  // Initialize Map
  initMap();


  /* ==========================================================================
     Contact Form & Newsletter Form Handling
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you soon.`);
    contactForm.reset();
  });

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to the Elite Cafe Newsletter!');
    newsletterForm.reset();
  });
});
