document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const toggleMenu = () => {
        const isOpen = nav.classList.toggle('active');
        menuBtn.classList.toggle('active');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const closeMenu = () => {
        nav.classList.remove('active');
        menuBtn.classList.remove('active');
        document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    let lastScrollTime = 0;
    const throttle = (fn, delay) => {
        return (...args) => {
            const now = Date.now();
            if (now - lastScrollTime >= delay) {
                lastScrollTime = now;
                fn(...args);
            }
        };
    };

    const updateActiveNav = throttle(() => {
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = navLinks.find(link => link.getAttribute('href') === `#${sectionId}`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }, 100);

    window.addEventListener('scroll', updateActiveNav);
});