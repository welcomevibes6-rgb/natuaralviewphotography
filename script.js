/*
 * NATUARALVIEW PHOTOGRAPHY - Premium JS Interactivity & Animations
 * Features: GSAP Animations, Canvas Particles, Slideshows, Custom Sliders, Gallery Filtering & Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. PRELOADER ACTION
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            gsap.to(preloader, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                onComplete: () => {
                    preloader.style.display = 'none';
                    // Trigger hero animations once preloader finishes
                    animateHeroContent();
                }
            });
        }, 1200); // 1.2s delay for luxury brand reveal
    });

    // 2. NAV SCROLL STATE
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active Link Highlight on Scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. MOBILE MENU TOGGLE
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // 4. HERO CINEMATIC SLIDESHOW
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));

        currentSlide = index;
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
        
        // Animating slides internal content with GSAP
        const currentContent = slides[currentSlide].querySelector('.hero-content');
        gsap.fromTo(currentContent, 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.4 }
        );
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 7000); // 7s autoplay for cinematic feel
    }

    function resetSlideShow() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    // Indicator Click Handler
    indicators.forEach(indicator => {
        indicator.addEventListener('click', (e) => {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            showSlide(slideIndex);
            resetSlideShow();
        });
    });

    startSlideShow();

    // Initial Hero Animation
    function animateHeroContent() {
        const firstHeroContent = slides[0].querySelector('.hero-content');
        gsap.fromTo(firstHeroContent, 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.3 }
        );
    }

    // 5. ANIMATED STAT COUNTER (IntersectionObserver)
    const counters = document.querySelectorAll('.counter-number');
    const countersContainer = document.getElementById('counters');
    let countersAnimated = false;

    const countUp = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds duration
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeProgress * target);
                
                counter.innerText = currentValue;

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };
            requestAnimationFrame(updateCount);
        });
    };

    if (countersContainer) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countUp();
                    countersAnimated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(countersContainer);
    }

    // 6. MASTERPIECE GALLERY - FILTER & LIGHTBOX
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryMasonry = document.getElementById('gallery-masonry');

    // Trigger masonry item active classes
    function initGallery() {
        galleryItems.forEach(item => item.classList.add('show'));
    }
    initGallery();

    // Filter Trigger
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            e.target.classList.add('active');

            const filterValue = e.target.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const categories = item.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });

            // Trigger GSAP stagger fade-in of visible gallery images
            const visibleItems = document.querySelectorAll('.gallery-item.show');
            gsap.fromTo(visibleItems, 
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
            );
        });
    });

    // Lightbox Setup
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let activeGalleryList = [];
    let currentLightboxIdx = 0;

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Re-populate active gallery list based on currently visible/filtered items
            activeGalleryList = Array.from(document.querySelectorAll('.gallery-item.show'));
            currentLightboxIdx = activeGalleryList.indexOf(item);
            openLightbox();
        });
    });

    function openLightbox() {
        const item = activeGalleryList[currentLightboxIdx];
        if (!item) return;

        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-item-title').innerText;
        const category = item.querySelector('.gallery-item-category').innerText;

        lightboxImg.src = img.src;
        lightboxCaption.innerHTML = `<strong>${title}</strong><span style="color:#ff6f00; font-size:0.75rem; letter-spacing:2px; display:block; text-transform:uppercase; margin-top:5px;">${category}</span>`;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Resume scroll
    }

    function navigateLightbox(dir) {
        currentLightboxIdx = (currentLightboxIdx + dir + activeGalleryList.length) % activeGalleryList.length;
        
        // Dynamic fade-out fade-in using GSAP
        gsap.to(lightboxImg, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                openLightbox();
                gsap.to(lightboxImg, { opacity: 1, duration: 0.3 });
            }
        });
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // Keyboard controls for Lightbox
    window.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // 7. CANVAS FLOATING EMBER PARTICLES (Wedding Section Background)
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const colors = ['rgba(255, 111, 0, 0.25)', 'rgba(255, 150, 26, 0.15)', 'rgba(255, 80, 0, 0.2)'];

        // Resize Canvas
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 100;
                this.size = Math.random() * 3 + 1;
                this.speedY = Math.random() * 0.7 + 0.2; // slow drift up
                this.speedX = Math.random() * 0.4 - 0.2; // slight sway
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.7 + 0.3;
            }

            update() {
                this.y -= this.speedY;
                this.x += this.speedX;

                // Swaying wave effect
                this.speedX += Math.sin(this.y * 0.005) * 0.01;

                if (this.y < -10) {
                    this.y = canvas.height + 10;
                    this.x = Math.random() * canvas.width;
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = this.size * 2;
                ctx.shadowColor = 'rgba(255, 111, 0, 0.4)';
                ctx.fill();
            }
        }

        // Init Particles
        function initParticles() {
            particlesArray = [];
            const count = Math.min(Math.floor(canvas.width / 25), 45); // density based on width
            for (let i = 0; i < count; i++) {
                particlesArray.push(new Particle());
            }
        }
        initParticles();

        // Animate loop
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // 8. TESTIMONIALS SLIDER CAROUSEL
    const slider = document.getElementById('testimonial-carousel');
    const slidesList = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');
    let sliderIdx = 0;

    // Create Carousel Dots
    slidesList.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('data-idx', i);
        dotsContainer.appendChild(dot);
    });

    const carouselDots = document.querySelectorAll('.carousel-dot');

    function updateSlider(index) {
        sliderIdx = index;
        slider.style.transform = `translateX(-${sliderIdx * 33.333}%)`;
        
        carouselDots.forEach(dot => dot.classList.remove('active'));
        carouselDots[sliderIdx].classList.add('active');
    }

    prevBtn.addEventListener('click', () => {
        let idx = (sliderIdx - 1 + slidesList.length) % slidesList.length;
        updateSlider(idx);
    });

    nextBtn.addEventListener('click', () => {
        let idx = (sliderIdx + 1) % slidesList.length;
        updateSlider(idx);
    });

    carouselDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            let idx = parseInt(e.target.getAttribute('data-idx'));
            updateSlider(idx);
        });
    });

    // Auto rotate testimonials
    setInterval(() => {
        let idx = (sliderIdx + 1) % slidesList.length;
        updateSlider(idx);
    }, 8500); // 8.5s scroll for reading comfort

    // 9. GSAP SCROLL-TRIGGERED REVEAL ANIMATIONS
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Fade in left elements
        gsap.utils.toArray('.reveal-left').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: -60,
                duration: 1.2,
                ease: 'power3.out'
            });
        });

        // Fade in right elements
        gsap.utils.toArray('.reveal-right').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: 60,
                duration: 1.2,
                ease: 'power3.out'
            });
        });

        // Stagger fade-in service/blog cards
        gsap.utils.toArray('.reveal-up').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 50,
                duration: 1.0,
                ease: 'power2.out'
            });
        });

        // Special Parallax on branding text
        gsap.from('.branding-title', {
            scrollTrigger: {
                trigger: '.branding-banner',
                start: 'top 95%',
                end: 'bottom 50%',
                scrub: true
            },
            y: -30,
            opacity: 0.8
        });
    }

    // 10. CONTACT FORM SUBMISSION
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Simulating API loading delay
            setTimeout(() => {
                const name = document.getElementById('name').value;
                const phone = document.getElementById('phone').value;
                const service = document.getElementById('service-type').value;

                // Logging details to simulate capturing inquiry
                console.log(`Luxury Studio Booking Request Received:
                    Client: ${name}
                    Phone: ${phone}
                    Service Requested: ${service}
                `);

                formStatus.className = 'form-status success';
                formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you ${name}! We have received your inquiry. Our luxury consultation team will contact you within 24 hours.`;
                
                // Resetting Form
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Fade out status after 5s
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }, 1800);
        });
    }
});
