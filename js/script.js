document.addEventListener('DOMContentLoaded', () => {
    const typingElement = document.querySelector('.typing-text');
    const roles = [
        'Front-End Developer',
        'UI / UX Enthusiast',
        'Web Experience Builder'
    ];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typingElement) {
        if (prefersReducedMotion) {
            typingElement.textContent = roles[0];
        } else {
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function typeAnimation() {
                const currentRole = roles[roleIndex];
                charIndex += isDeleting ? -1 : 1;
                typingElement.textContent = currentRole.substring(0, charIndex);

                let delay = isDeleting ? 45 : 90;
                if (!isDeleting && charIndex === currentRole.length) {
                    isDeleting = true;
                    delay = 1600;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    delay = 350;
                }

                window.setTimeout(typeAnimation, delay);
            }

            typeAnimation();
        }
    }

    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]');

    try {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme === 'light' || savedTheme === 'dark') {
            htmlElement.setAttribute('data-theme', savedTheme);
        }
    } catch (error) {
        console.warn('Preferensi tema tidak dapat dibaca dari penyimpanan lokal.', error);
    }

    function updateThemeIcon(theme) {
        const isDark = theme === 'dark';
        themeIcon.className = isDark ? 'bx bx-sun' : 'bx bx-moon';
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
        themeColor.setAttribute('content', isDark ? '#0b1120' : '#f6f8fb');
    }

    updateThemeIcon(htmlElement.getAttribute('data-theme') || 'dark');

    themeToggleBtn.addEventListener('click', () => {
        const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        updateThemeIcon(newTheme);

        try {
            localStorage.setItem('portfolio-theme', newTheme);
        } catch (error) {
            console.warn('Preferensi tema tidak dapat disimpan.', error);
        }
    });

    const menuButton = document.getElementById('menu-icon');
    const navbar = document.getElementById('navbar');
    const menuIcon = menuButton.querySelector('i');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMenu() {
        navbar.classList.remove('active');
        menuIcon.className = 'bx bx-menu';
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Buka menu');
    }

    menuButton.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('active');
        menuIcon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    });

    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    const sections = document.querySelectorAll('main section[id]');
    let scrollScheduled = false;

    function updateActiveLink() {
        const currentPosition = window.scrollY + 170;
        sections.forEach(section => {
            if (currentPosition >= section.offsetTop && currentPosition < section.offsetTop + section.offsetHeight) {
                navLinks.forEach(link => {
                    const isActive = link.getAttribute('href') === '#' + section.id;
                    link.classList.toggle('active', isActive);
                    if (isActive) {
                        link.setAttribute('aria-current', 'location');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', () => {
        if (!scrollScheduled) {
            window.requestAnimationFrame(() => {
                updateActiveLink();
                scrollScheduled = false;
            });
            scrollScheduled = true;
        }
    }, { passive: true });

    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add('active'));
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedFilter = button.dataset.filter;
            filterButtons.forEach(filterButton => {
                const isSelected = filterButton === button;
                filterButton.classList.toggle('active', isSelected);
                filterButton.setAttribute('aria-pressed', String(isSelected));
            });

            portfolioCards.forEach(card => {
                const matchesFilter = selectedFilter === 'all' || card.dataset.category === selectedFilter;
                card.classList.toggle('is-hidden', !matchesFilter);
            });
        });
    });

    const downloadCvBtn = document.getElementById('download-cv');

    function escapePdfText(text) {
        return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    }

    function createCvPdf() {
        const lines = [
            'CURRICULUM VITAE',
            'Front-End Developer | UI / UX Enthusiast',
            '',
            'PROFIL',
            'Front-End Developer yang membangun pengalaman web modern,',
            'responsif, dan nyaman digunakan. Tertarik pada antarmuka,',
            'aksesibilitas, dan pengembangan produk digital.',
            '',
            'KEAHLIAN',
            'HTML, CSS, JavaScript, React, UI responsif, Git dan GitHub.',
            '',
            'PENDEKATAN KERJA',
            'Memahami kebutuhan, merancang pengalaman, membangun,',
            'menguji, dan menyempurnakan solusi digital.',
            '',
            'KONTAK',
            'Email: maknum.munib@example.com',
            '',
            'Catatan: ganti alamat email contoh ini sebelum dibagikan.'
        ];

        let content = '0.04 0.55 0.49 rg\n';
        content += '54 790 70 4 re f\n';
        content += '0.08 0.12 0.20 rg\n';
        content += 'BT\n/F1 25 Tf\n1 0 0 1 54 752 Tm\n(Maknum Munib) Tj\nET\n';
        content += '0.30 0.35 0.42 rg\n';
        content += 'BT\n/F1 11 Tf\n1 0 0 1 54 730 Tm\n(Front-End Developer) Tj\nET\n';
        content += '0.04 0.55 0.49 rg\n';
        content += '54 708 487 1 re f\n';

        let y = 680;
        lines.forEach((line, index) => {
            if (line && ['PROFIL', 'KEAHLIAN', 'PENDEKATAN KERJA', 'KONTAK'].includes(line)) {
                content += '0.04 0.55 0.49 rg\n';
                content += 'BT\n/F1 12 Tf\n1 0 0 1 54 ' + y + ' Tm\n(' + escapePdfText(line) + ') Tj\nET\n';
                y -= 22;
            } else {
                content += (index === lines.length - 1 ? '0.42 0.46 0.52' : '0.16 0.20 0.27') + ' rg\n';
                content += 'BT\n/F1 10 Tf\n1 0 0 1 54 ' + y + ' Tm\n(' + escapePdfText(line) + ') Tj\nET\n';
                y -= line ? 17 : 9;
            }
        });

        const objects = [
            '<< /Type /Catalog /Pages 2 0 R >>',
            '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
            '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
            '<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream',
            '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
        ];
        let pdf = '%PDF-1.4\n';
        const offsets = [0];

        objects.forEach((object, index) => {
            offsets.push(pdf.length);
            pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
        });

        const xrefOffset = pdf.length;
        pdf += 'xref\n0 ' + (objects.length + 1) + '\n';
        pdf += '0000000000 65535 f \n';
        offsets.slice(1).forEach(offset => {
            pdf += String(offset).padStart(10, '0') + ' 00000 n \n';
        });
        pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\n';
        pdf += 'startxref\n' + xrefOffset + '\n%%EOF';
        return new Blob([pdf], { type: 'application/pdf' });
    }

    downloadCvBtn.addEventListener('click', event => {
        event.preventDefault();
        const downloadUrl = URL.createObjectURL(createCvPdf());
        const downloadLink = document.createElement('a');
        downloadLink.href = downloadUrl;
        downloadLink.download = 'CV_Maknum_Munib.pdf';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    });

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const senderName = document.getElementById('sender-name').value.trim();
        const senderEmail = document.getElementById('sender-email').value.trim();
        const message = document.getElementById('sender-message').value.trim();
        const subject = encodeURIComponent('Pesan dari ' + senderName);
        const body = encodeURIComponent('Nama: ' + senderName + '\nEmail: ' + senderEmail + '\n\n' + message);
        formStatus.textContent = 'Aplikasi email Anda akan dibuka untuk mengirim pesan.';
        window.location.href = 'mailto:maknum.munib@example.com?subject=' + subject + '&body=' + body;
    });

    document.getElementById('current-year').textContent = String(new Date().getFullYear());
    updateActiveLink();
});
