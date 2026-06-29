// 1. Handle Welcome Screen Fade Out
document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    
    // Wait for 2 seconds, then fade out the welcome screen
    setTimeout(() => {
        welcomeScreen.style.opacity = '0';
        welcomeScreen.style.visibility = 'hidden';
    }, 2000);
});

// 2. Handle Scroll Animations (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // If the section is in the viewport, add the 'show' class
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Optional: Remove the class if you want the animation to repeat every time you scroll up/down
            entry.target.classList.remove('show'); 
        }
    });
}, {
    threshold: 0.1 // Triggers when 10% of the section is visible
});

// Select all elements with the class 'hidden' and observe them
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));