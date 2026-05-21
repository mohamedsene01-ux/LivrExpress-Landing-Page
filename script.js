document.addEventListener('DOMContentLoaded', () => {
    // Toggle Mobile Menu
    const burger = document.getElementById('burger');
    const navLinks = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle burger icon
        if (navLinks.classList.contains('active')) {
            burger.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            burger.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Sticky Header visual changes on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
            header.style.padding = '0';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            header.style.padding = '0'; // Kept handled by css padding on inner element, but we can adjust overall header height if needed
        }
    });

    // Smooth reveal animation on scroll
    const revealElements = document.querySelectorAll('.step, .pricing-card, .testimonial-card');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                if (entry.target.classList.contains('popular') && window.innerWidth > 992) {
                    entry.target.style.transform = 'scale(1.05)';
                } else {
                    entry.target.style.transform = 'translateY(0)';
                }
                observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        if (el.classList.contains('popular') && window.innerWidth > 992) {
             el.style.transform = 'scale(1.05) translateY(30px)';
        } else {
             el.style.transform = 'translateY(30px)';
        }
        
        // Staggered delay based on flex layout visual order
        el.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${index % 3 * 0.15}s`;
        revealObserver.observe(el);
    });

    // Contact Modal Logic
    const modal = document.getElementById('contact-modal');
    const openModalBtns = document.querySelectorAll('.open-contact-modal');
    const closeModalBtn = document.querySelector('.close-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default anchor behavior
            modal.style.display = 'flex';
            // Small delay to allow display:flex to apply before adding opacity class for animation
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
            
            // If mobile menu is open, close it
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                burger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Wait for transition to finish
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle form submission (prevent default refresh)
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Merci pour votre demande ! Nous vous recontacterons très vite.');
            closeModal();
            contactForm.reset();
        });
    }
});
