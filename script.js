document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');
    const serviceBtn = document.getElementById('service-btn');
    const dropdown = document.querySelector('.dropdown');

    // 1. Toggle Mobile Menu
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent event bubbling
        navList.classList.toggle('active');
        
        // Icon change (Bars to X)
        const icon = menuToggle.querySelector('i');
        if (navList.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // 2. Toggle Dropdown on Mobile
    serviceBtn.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            dropdown.classList.toggle('open');
        }
    });

    // 3. Close menu when clicking a link (except dropdown)
    document.querySelectorAll('.nav-links a:not(#service-btn)').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.replace('fa-times', 'fa-bars');
        });
    });

    // 4. Close menu when clicking outside the header/menu
    document.addEventListener('click', (e) => {
        if (!navList.contains(e.target) && !menuToggle.contains(e.target)) {
            navList.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
});