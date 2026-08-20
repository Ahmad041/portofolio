import { animate, stagger, inView } from "https://cdn.jsdelivr.net/npm/framer-motion@11.5.4/dom/+esm";

document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(11, 12, 16, 0.9)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.background = 'rgba(11, 12, 16, 0.7)';
        }
    });

    // 2. Hero Section Animations (Staggered)
    animate(
        ".stagger-element",
        { opacity: [0, 1], y: [30, 0] },
        { 
            duration: 0.8, 
            delay: stagger(0.2, { startDelay: 0.1 }),
            easing: [0.22, 1, 0.36, 1] 
        }
    );

    // 3. Scroll Animations for Sections (inView)
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    fadeUpElements.forEach((el) => {
        // Initial hidden state
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        
        inView(el, (info) => {
            animate(info.target, 
                { opacity: 1, y: 0 }, 
                { duration: 0.8, easing: [0.22, 1, 0.36, 1] }
            );
            return () => {
                // Optional: reset on leave
                // animate(info.target, { opacity: 0, y: 40 });
            };
        }, { margin: "-10% 0px -10% 0px" }); // Trigger slightly before it enters fully
    });
});
