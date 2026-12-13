// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Contact Form Submission Feedback
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userName = document.getElementById('name').value;
    const userSite = document.getElementById('website').value;

    formFeedback.textContent = `Thank you, ${userName}! Your SEO request for (${userSite}) has been received. Soishob will contact you soon.`;
    contactForm.reset();

    setTimeout(() => {
        formFeedback.textContent = '';
    }, 6000);
});