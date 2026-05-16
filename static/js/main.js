document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // --- Scroll & Navbar logic ---
  const navbar = document.getElementById('navbar');
  const scrollIndicator = document.getElementById('scrollIndicator');
  
  window.addEventListener('scroll', () => {
    // Navbar background
    if (window.scrollY > 100) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }

    // Scroll indicator fade out
    if (scrollIndicator) {
      scrollIndicator.style.opacity = window.scrollY > 80 ? '0' : '1';
    }
  }, { passive: true });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.classList.contains('navbar__burger--open');
      if (isOpen) {
        mobileMenuBtn.classList.remove('navbar__burger--open');
        mobileMenu.style.opacity = '0';
        setTimeout(() => mobileMenu.style.display = 'none', 300);
      } else {
        mobileMenuBtn.classList.add('navbar__burger--open');
        mobileMenu.style.display = 'flex';
        // Trigger reflow
        void mobileMenu.offsetWidth;
        mobileMenu.style.opacity = '1';
      }
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('.navbar__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('navbar__burger--open');
        mobileMenu.style.opacity = '0';
        setTimeout(() => mobileMenu.style.display = 'none', 300);
      });
    });
  }

  // Active Navbar link highlighting
  const sections = ['home', 'collections', 'projects', 'about', 'bespoke'];
  const navLinks = document.querySelectorAll('.navbar__nav .navbar__link');
  
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('navbar__link--active');
          } else {
            link.classList.remove('navbar__link--active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -60% 0px' });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) navObserver.observe(el);
  });

  // --- Scroll Animations (replacing Framer Motion) ---
  const animateElements = document.querySelectorAll('.js-animate');
  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  animateElements.forEach(el => animationObserver.observe(el));
  
  // Also observe elements that don't have js-animate but are fade-in (like Hero elements)
  setTimeout(() => {
     document.querySelectorAll('#home .fade-in').forEach(el => el.classList.add('is-visible'));
  }, 100);

  // --- Carousels ---
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => {
    try {
      const images = JSON.parse(carousel.dataset.images || '[]');
      if (images.length === 0) return;

      let current = 0;
      const imgElement = carousel.querySelector('.carousel__img');
      const prevBtn = carousel.querySelector('.prev-btn');
      const nextBtn = carousel.querySelector('.next-btn');
      const curCountEl = carousel.querySelector('.cur-count');

      const updateCarousel = () => {
        imgElement.style.opacity = '0';
        setTimeout(() => {
          imgElement.src = images[current];
          imgElement.style.opacity = '1';
          curCountEl.textContent = String(current + 1).padStart(2, '0');
        }, 300); // Wait for fade out
      };

      prevBtn.addEventListener('click', () => {
        current = current === 0 ? images.length - 1 : current - 1;
        updateCarousel();
      });

      nextBtn.addEventListener('click', () => {
        current = current === images.length - 1 ? 0 : current + 1;
        updateCarousel();
      });
      
      // Ensure smooth transition on image itself
      imgElement.style.transition = 'opacity 0.3s ease-in-out';
    } catch (e) {
      console.error("Error initializing carousel", e);
    }
  });

  // --- Forms ---
  const enquiryForm = document.getElementById('enquiryForm');
  const enquirySuccess = document.getElementById('enquirySuccess');
  const enquirySubmitBtn = document.getElementById('enquirySubmitBtn');

  if (enquiryForm) {
    const submitBtn = document.getElementById('enquirySubmitBtn');

    enquiryForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(enquiryForm);
        formData.append("access_key", "c6c6db42-4c48-4531-929d-33fec6a76374");

        const originalText = submitBtn.textContent;

        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                enquiryForm.style.display = 'none';
                enquirySuccess.style.display = 'block';
                enquiryForm.reset();
            } else {
                alert("Error: " + data.message);
            }

        } catch (error) {
            alert("Something went wrong. Please try again.");
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.style.display = 'none';
      newsletterSuccess.style.display = 'block';
    });
  }
});
