document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileMenuBtn.innerHTML = navLinks.classList.contains('active') ? 
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
  
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  
    // Hero Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    function showSlide(n) {
      slides.forEach(slide => slide.classList.remove('active'));
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
      showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
      showSlide(currentSlide - 1);
    }
    
    // Button controls
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto-advance slides
    let slideInterval = setInterval(nextSlide, 2000);
    
    // Pause on hover
    const heroSlider = document.querySelector('.hero-slider');
    heroSlider.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    
    heroSlider.addEventListener('mouseleave', () => {
      slideInterval = setInterval(nextSlide, 2000);
    });
  
    // Sticky Header
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  
    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    });
    
    backToTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      });
    });
  
    // Form Submission
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        // Here you would typically send this data to your server
        // For demo, we'll just show an alert
        alert(`Thank you for your submission! We'll contact you shortly.`);
        
        // Reset form
        this.reset();
      });
    });
  
    // Initialize other page-specific scripts
    if (document.querySelector('.testimonial-slider')) {
      initTestimonialSlider();
    }
    
    if (document.getElementById('clinicMap')) {
      initMap();
    }
  });
  
  // Testimonial Slider
  function initTestimonialSlider() {
    let testimonialIndex = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    
    function showTestimonial(n) {
      testimonials.forEach(testimonial => testimonial.style.display = 'none');
      testimonialIndex = (n + testimonials.length) % testimonials.length;
      testimonials[testimonialIndex].style.display = 'block';
    }
    
    showTestimonial(0);
    
    // Auto-advance testimonials
    setInterval(() => {
      showTestimonial(testimonialIndex + 1);
    }, 5000);
  }
  
  // Google Maps Integration
  function initMap() {
    // Clinic coordinates (replace with your actual address)
    const clinicLocation = { lat: 40.7128, lng: -74.0060 };
    
    // Create map centered at clinic
    const map = new google.maps.Map(document.getElementById("clinicMap"), {
      zoom: 15,
      center: clinicLocation,
      styles: [
        {
          "featureType": "poi.medical",
          "elementType": "geometry",
          "stylers": [{ "color": "#e0e0e0" }]
        },
        {
          "featureType": "poi.medical",
          "elementType": "labels.icon",
          "stylers": [{ "visibility": "on" }]
        }
      ]
    });
    
    // Add marker with custom icon
    const marker = new google.maps.Marker({
      position: clinicLocation,
      map: map,
      title: "OrthoCare+ Clinic",
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
        scaledSize: new google.maps.Size(40, 40)
      }
    });
    
    // Info Window Content
    const contentString = `
      <div style="padding: 10px;">
        <h3 style="margin: 0 0 5px; color: #0077b6;">OrthoCare+</h3>
        <p style="margin: 0;">123 Medical Center Drive</p>
        <p style="margin: 5px 0 0;"><a href="https://maps.google.com?q=123+Medical+Center+Drive" target="_blank">Get Directions</a></p>
      </div>
    `;
    
    const infowindow = new google.maps.InfoWindow({
      content: contentString
    });
    
    marker.addListener("click", () => {
      infowindow.open(map, marker);
    });
    
    // Open info window by default
    infowindow.open(map, marker);
  }
  
  // Load Google Maps API
  function loadGoogleMaps() {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }
  
  // Initialize map when needed
  if (document.getElementById('clinicMap')) {
    window.addEventListener('DOMContentLoaded', loadGoogleMaps);
  }