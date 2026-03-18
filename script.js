document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation
    document.querySelector('.btn-primary').addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('#modulo1').scrollIntoView({ behavior: 'smooth' });
    });

    // Simple interaction tracker
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                checkbox.parentElement.style.opacity = '0.6';
                checkbox.parentElement.style.textDecoration = 'line-through';
            } else {
                checkbox.parentElement.style.opacity = '1';
                checkbox.parentElement.style.textDecoration = 'none';
            }
        });
    });

    // Reveal animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.module').forEach(el => observer.observe(el));
});
