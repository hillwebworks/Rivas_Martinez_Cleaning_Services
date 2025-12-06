// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================
const heroBackground = document.querySelector('.hero-background');

if (heroBackground) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    });
}

// ============================================
// REVIEWS FUNCTIONALITY
// ============================================
const reviews = [
    {
        name: 'Tara TheLe',
        rating: 5,
        date: 'a month ago',
        text: 'I just moved into my new 2-story home (around 2,500 sqft) and hired their team for a deep cleaning — they were incredible! Their team worked for over 5 hours and went above and beyond. Every corner, baseboard, cabinet, and window sill was spotless.',
        response: 'Thank you so much, Miss Tara TheLe, for trusting us to clean your beautiful home after your move. You and your husband are very important clients to us.'
    },
    {
        name: 'Harold Dozier',
        rating: 5,
        date: '6 months ago',
        text: 'Gave my best friend as a birthday gift. Wow! Was I impressed with deep cleaning. Baseboards, kitchen cabinets, appliances, even the toilet and behind it clean and looking new like when house was built. Topping it off were personal touches in photos. I highly recommend Rivas Martinez Cleaning Services.',
        response: 'Thank you, Mr. Harold Dozier, for giving us the opportunity and the trust to clean the home of someone special.'
    },
    {
        name: 'Terrance Potlow',
        rating: 5,
        date: '10 months ago',
        text: 'Rivas Martinez Cleaning Services did a wonderful job on cleaning our home. We purchased Deep Cleaning for the entire home. Services include sweeping, mopping, and shampooing the carpet in each room. Also, they folded clothes, wipe down everything thoroughly.',
        response: 'Thank you for your words, it was truly a nice experience that we had with you, very kind indeed and we are happy that we have met all your expectations at work.'
    },
    {
        name: 'Cherena Mills',
        rating: 5,
        date: '2 weeks ago',
        text: 'Rivas Martinez Cleaning Service did an amazing job on cleaning my living room sectional and rug! They were very friendly and ensured I was satisfied with their services. I will definitely recommend them to family, friends and anybody who needs a good cleaning! I will definitely be using their services again!',
        response: null
    },
    {
        name: 'Susan Parcell',
        rating: 5,
        date: '2 weeks ago',
        text: 'This is the BEST cleaning service ever! We hired them for our move out clean and they cleaned far beyond our expectations. In addition to their amazing services, they are so friendly! What\'s more is that we left a valuable family heirloom behind and they went out of their way to return it to us safely.',
        response: null
    },
    {
        name: 'leslie Renteria',
        rating: 5,
        date: '2 months ago',
        text: 'Rivas Martinez Cleaning Services did a phenomenal job with our carpets and the upholstery on our chairs! They were very responsive, came out the same day, and did excellent work. Highly recommend!',
        response: 'Good evening, Miss Lesley, thank you so much for the opportunity you gave us to appreciate our work. You were truly kind to us and our team.'
    },
    {
        name: 'Jerad Heintschel',
        rating: 5,
        date: 'a month ago',
        text: 'Rivas cleaning service did a fantastic job deep cleaning my house today. Lots and dust and dirt had accumulated over the years and it was difficult to imagine the house looking like new again. I am tremendously satisfied with the quality of their work. Carpets stains are gone and the house smells wonderful and looks even better!',
        response: 'Thank you so much, Mr. Jerad Heintschel, for giving us the opportunity to transform your beautiful home. We\'re so glad you liked our work.'
    },
    {
        name: 'Anaya V',
        rating: 5,
        date: '11 months ago',
        text: 'I truly wish i could have the option to rate higher with the service they provided and communication. This is the best cleaning service I ever had we did a deep cleaning 3700 square foot house and the pricing was so reasonable I almost couldn\'t believe it. The quality of work was exceptional.',
        response: 'Thank you Miss Anaya for your sincere words with all your heart, you are truly very kind and were very wonderful with us.'
    },
    {
        name: 'Billy Smoot',
        rating: 5,
        date: '2 months ago',
        text: 'After reading the excellent reviews on Google I scheduled a deep cleaning with Rivas Martinez. They definitely deserve all the 5 star reviews! I\'ve lived in my home for 10 years and it\'s never been this clean. They even cleaned the dust off my floor fans. I will have them return monthly. It\'s great living in a house this clean!',
        response: 'Thank you, Mr. Billy Smoot, for trusting us and for viewing our profile and customer reviews. We do wonderful work, and we\'re grateful that you experienced it firsthand.'
    },
    {
        name: 'Danielle Davenport',
        rating: 5,
        date: '3 weeks ago',
        text: 'This is the best cleaning company we\'ve ever hired and will be our go-to cleaners in the future. We hired them to deep clean a home we had just bought and were getting ready to move into. They were so thorough and diligent, I absolutely loved their attention to detail.',
        response: null
    },
    {
        name: 'Patricia Seeley',
        rating: 5,
        date: '3 months ago',
        text: 'Rivas Martinez Cleaning sent a crew to clean my home I lived in for 47 years to ready to put on real estate market. They got rid of years of dirt and grime. The sinks, bathtubs, windows, blinds, interior refrigerator looked brand new!!! I was amazed at the transformation.',
        response: null
    },
    {
        name: 'TINA NCUBE',
        rating: 5,
        date: '3 weeks ago',
        text: 'Great cleaning team who\'ve also done a great job with my carpet cleaning. They turn up on time and are available at short notice, leaving little touches like air fresheners in the bathroom and the house smelling amazing!',
        response: null
    },
    {
        name: 'Supa',
        rating: 5,
        date: '3 months ago',
        text: 'Every corner, surface, and hidden spot was spotless when they were done — the kind of deep, thorough clean that makes your home feel brand new. They didn\'t just clean; they cared about the quality of their work, which really stood out. What impressed me most was their efficiency without cutting corners. They worked quickly but still delivered perfection, leaving the place smelling fresh and looking immaculate.',
        response: null
    }
];

function renderStars(rating) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function createReviewCard(review) {
    return `
        <div class="review-card">
            <div class="review-header">
                <div class="reviewer-info">
                    <h4>${review.name}</h4>
                    <p>${review.date}</p>
                </div>
                <div class="stars">${renderStars(review.rating)}</div>
            </div>
            <p class="review-text">${review.text}</p>
            ${review.response ? `<p class="review-response"><strong>Response from owner:</strong> ${review.response}</p>` : ''}
        </div>
    `;
}

function displayReviews(limit = 6) {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    reviewsGrid.innerHTML = '';
    
    // Only show the limited number of reviews for the slider
    const reviewsToShow = reviews.slice(0, limit);
    reviewsToShow.forEach(review => {
        reviewsGrid.innerHTML += createReviewCard(review);
    });

    // Store remaining reviews separately (not in the slider)
    // They will be shown when "View More Reviews" is clicked
    window.remainingReviews = reviews.slice(limit);
}

// View more reviews button is now a link to Google reviews page
// No JavaScript functionality needed

// Initialize reviews on page load
if (document.getElementById('reviewsGrid')) {
    displayReviews(6);
    // Initialize sliders after reviews are displayed
    setTimeout(() => {
        if (typeof initAllSliders === 'function') {
            initAllSliders();
        }
    }, 100);
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Create mailto link (in production, this would be an API call)
        const subject = encodeURIComponent(`Cleaning Service Inquiry - ${data.service || 'General'}`);
        const body = encodeURIComponent(
            `Name: ${data.name}\n` +
            `Email: ${data.email}\n` +
            `Phone: ${data.phone || 'Not provided'}\n` +
            `Service: ${data.service || 'Not specified'}\n\n` +
            `Message:\n${data.message}`
        );
        
        const mailtoLink = `mailto:rivasmartinezcleaningservices@gmail.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        alert('Thank you for your inquiry! Your email client should open. If not, please call us at (281) 908-8284');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// GALLERY LIGHTBOX (if on gallery page)
// ============================================
function initGalleryLightbox() {
    const galleryImages = document.querySelectorAll('.category-gallery img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
            `;
            
            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
            `;
            
            lightbox.appendChild(lightboxImg);
            document.body.appendChild(lightbox);
            
            // Close on click
            lightbox.addEventListener('click', () => {
                document.body.removeChild(lightbox);
            });
            
            // Close on escape key
            const closeLightbox = (e) => {
                if (e.key === 'Escape') {
                    document.body.removeChild(lightbox);
                    document.removeEventListener('keydown', closeLightbox);
                }
            };
            document.addEventListener('keydown', closeLightbox);
        });
    });
}

// Initialize gallery lightbox if on gallery page
if (document.querySelector('.category-gallery')) {
    initGalleryLightbox();
}

// ============================================
// MOBILE SLIDER FUNCTIONALITY
// ============================================
function initSlider(sliderId, prevBtn, nextBtn, indicatorsId) {
    const slider = document.getElementById(sliderId);
    const prevButton = prevBtn;
    const nextButton = nextBtn;
    const indicators = document.getElementById(indicatorsId);
    
    if (!slider) return;

    // Only count visible items (not hidden reviews)
    const items = Array.from(slider.children).filter(item => {
        return !item.classList.contains('review-hidden') && 
               item.style.display !== 'none' &&
               window.getComputedStyle(item).display !== 'none';
    });
    
    let currentIndex = 0;
    const totalItems = items.length;

    // Create indicators
    if (indicators && totalItems > 0) {
        indicators.innerHTML = '';
        for (let i = 0; i < totalItems; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'slider-indicator' + (i === 0 ? ' active' : '');
            indicator.setAttribute('aria-label', `Go to slide ${i + 1}`);
            indicator.addEventListener('click', () => goToSlide(i));
            indicators.appendChild(indicator);
        }
    }

    function updateSlider() {
        if (items[currentIndex]) {
            slider.scrollTo({
                left: items[currentIndex].offsetLeft - slider.offsetLeft,
                behavior: 'smooth'
            });
        }
        updateIndicators();
    }

    function updateIndicators() {
        if (indicators) {
            const indicatorButtons = indicators.querySelectorAll('.slider-indicator');
            indicatorButtons.forEach((btn, index) => {
                btn.classList.toggle('active', index === currentIndex);
            });
        }
    }

    function goToSlide(index) {
        if (index < 0) {
            currentIndex = totalItems - 1;
        } else if (index >= totalItems) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        updateSlider();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // Button handlers
    if (nextButton) {
        nextButton.addEventListener('click', nextSlide);
    }
    if (prevButton) {
        prevButton.addEventListener('click', prevSlide);
    }

    // Touch swipe functionality
    let touchStartX = 0;
    let touchEndX = 0;
    const minSwipeDistance = 50;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeDistance = touchStartX - touchEndX;
        
        if (Math.abs(swipeDistance) > minSwipeDistance) {
            if (swipeDistance > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
        }
    }

    // Update current index on scroll (for manual scrolling)
    slider.addEventListener('scroll', () => {
        const scrollPosition = slider.scrollLeft + slider.offsetWidth / 2;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (item && item.offsetLeft <= scrollPosition && item.offsetLeft + item.offsetWidth > scrollPosition) {
                if (currentIndex !== i) {
                    currentIndex = i;
                    updateIndicators();
                }
                break;
            }
        }
    }, { passive: true });

    // Keyboard navigation
    slider.setAttribute('tabindex', '0');
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
}

// Initialize all sliders
function initAllSliders() {
    // Services slider
    const servicesPrev = document.querySelector('.services-slider-wrapper .slider-btn-prev');
    const servicesNext = document.querySelector('.services-slider-wrapper .slider-btn-next');
    if (servicesPrev && servicesNext) {
        initSlider('servicesSlider', servicesPrev, servicesNext, 'servicesIndicators');
    }

    // Gallery slider (main page)
    const galleryPrev = document.querySelector('.gallery-slider-wrapper .slider-btn-prev');
    const galleryNext = document.querySelector('.gallery-slider-wrapper .slider-btn-next');
    if (galleryPrev && galleryNext) {
        initSlider('gallerySlider', galleryPrev, galleryNext, 'galleryIndicators');
    }

    // Reviews slider
    const reviewsPrev = document.querySelector('.reviews-slider-wrapper .slider-btn-prev');
    const reviewsNext = document.querySelector('.reviews-slider-wrapper .slider-btn-next');
    if (reviewsPrev && reviewsNext) {
        initSlider('reviewsGrid', reviewsPrev, reviewsNext, 'reviewsIndicators');
    }

    // Features slider
    const featuresPrev = document.querySelector('.features-slider-wrapper .slider-btn-prev');
    const featuresNext = document.querySelector('.features-slider-wrapper .slider-btn-next');
    if (featuresPrev && featuresNext) {
        initSlider('featuresSlider', featuresPrev, featuresNext, 'featuresIndicators');
    }

    // Category gallery sliders (gallery page)
    const categorySliders = document.querySelectorAll('.category-gallery-slider');
    categorySliders.forEach(slider => {
        const category = slider.getAttribute('data-category');
        const wrapper = slider.closest('.category-gallery-wrapper');
        if (wrapper) {
            const prevBtn = wrapper.querySelector('.slider-btn-prev');
            const nextBtn = wrapper.querySelector('.slider-btn-next');
            const indicators = wrapper.querySelector(`[data-indicators="${category}"]`);
            
            if (prevBtn && nextBtn) {
                // Create unique ID for each category slider
                const sliderId = `categorySlider-${category}`;
                slider.id = sliderId;
                if (indicators) {
                    indicators.id = `categoryIndicators-${category}`;
                }
                initSlider(sliderId, prevBtn, nextBtn, indicators ? indicators.id : null);
            }
        }
    });
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Trigger initial animation for hero
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }

    // Initialize sliders after reviews are loaded
    if (document.getElementById('reviewsGrid')) {
        // Wait for reviews to be populated
        setTimeout(() => {
            initAllSliders();
        }, 500);
    } else {
        initAllSliders();
    }

    // Reinitialize sliders on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            initAllSliders();
        }, 250);
    });
});

