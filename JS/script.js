
document.addEventListener('DOMContentLoaded', function() {
    const darkToggle = document.getElementById('dark-toggle');
    const body = document.body;
    
    if (darkToggle) {
        darkToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const icon = darkToggle.querySelector('.toggle-icon');
            icon.textContent = body.classList.contains('dark-mode') ? '🌙' : '☀️';
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
        });
        
        
        if (localStorage.getItem('darkMode') === 'true') {
            body.classList.add('dark-mode');
            darkToggle.querySelector('.toggle-icon').textContent = '🌙';
        }
    }

    
    window.scrollToBooking = function() {
        const el = document.getElementById('booking');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

   
    document.querySelectorAll('section, .feature-card, .page-hero, .service-card, .package-card, .advice-card').forEach(el => {
        observer.observe(el);
    });

    
    document.querySelectorAll('.cta-button, .dark-toggle, .tab-btn, .view-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.transform = 'scale(1.05)');
        btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
    });

 
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
           
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tab).classList.add('active');
        });
    });

    
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
        });
    });

    const faqSearch = document.getElementById('faq-search');
    if (faqSearch) {
        faqSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.faq-item').forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query) ? 'block' : 'none';
            });
        });
    }

   
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    let currentIndex = 0;
    const images = [];

    document.querySelectorAll('.gallery-item img').forEach((img, index) => {
        images.push(img.dataset.lightbox);
        img.addEventListener('click', () => openLightboxModal(index));
    });

    function openLightboxModal(index) {
        currentIndex = index;
        lightboxImg.src = images[index];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    document.getElementById('prev')?.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
    });

    document.getElementById('next')?.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

   
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم إرسال استفسارك بنجاح! سنرد خلال 24 ساعة.');
            contactForm.reset();
        });
    }

    
    document.querySelectorAll('.floating-label input, .floating-label textarea, .floating-label select').forEach(field => {
        field.addEventListener('focus', () => field.parentElement.classList.add('focused'));
        field.addEventListener('blur', () => {
            if (!field.value) field.parentElement.classList.remove('focused');
        });
    });
});
