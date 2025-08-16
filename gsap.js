function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// GSAP Timeline Animation
gsap.registerPlugin(ScrollTrigger);

// Initial state
gsap.set([".logo", ".nav-links li", ".menu-icon"], { opacity: 0, y: -20 });
gsap.set(".profile-img", { opacity: 0, y: 50 });
gsap.set(["h1", "h2", ".description", ".btn", ".arrow"], { opacity: 0, y: 30 });

// Main timeline
const tl = gsap.timeline();

tl.to(".logo", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
  .to(".nav-links li", { 
    opacity: 1, 
    y: 0, 
    duration: 0.6, 
    stagger: 0.1, 
    ease: "power2.out" 
  }, "-=0.4")
  .to(".menu-icon", { 
    opacity: 1, 
    y: 0, 
    duration: 0.6, 
    ease: "power2.out" 
  }, "-=0.4")
  .to(".profile-img", { 
    opacity: 1, 
    y: 0, 
    duration: 1, 
    ease: "power3.out" 
  }, "-=0.2")
  .to(["h1", "h2", ".description", ".btn", ".arrow"], { 
    opacity: 1, 
    y: 0, 
    duration: 0.8, 
    stagger: 0.1, 
    ease: "power3.out" 
  }, "-=0.6");

// Hover animations
gsap.utils.toArray('.nav-links li a, .btn').forEach(element => {
    element.addEventListener('mouseenter', () => {
        gsap.to(element, { y: -3, duration: 0.3, ease: "power2.out" });
    });
    
    element.addEventListener('mouseleave', () => {
        gsap.to(element, { y: 0, duration: 0.3, ease: "power2.out" });
    });
});

// Smooth scrolling with Locomotive Scroll
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement && typeof locoScroll !== 'undefined') {
            locoScroll.scrollTo(targetElement, { duration: 1.2, easing: [0.65, 0, 0.35, 1] }); // Example easing
             // Close mobile menu after click
            const navLinks = document.getElementById("navLinks");
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        } else if (targetElement) {
             // Fallback for browsers without smooth scroll support or if locoScroll is not initialized
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu after click
            const navLinks = document.getElementById("navLinks");
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

  