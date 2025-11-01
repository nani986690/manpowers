document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    document.addEventListener('click', function(event) {
        const isClickInsideNav = navToggle?.contains(event.target) || navMenu?.contains(event.target);

        if (!isClickInsideNav && navMenu?.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu?.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
});