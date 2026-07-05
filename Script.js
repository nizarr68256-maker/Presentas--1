const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');
});

// Animasi fade-in saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    const mainContent = document.querySelector('.content-container');
    mainContent.classList.add('fade-in');
    setTimeout(() => {
        mainContent.classList.add('visible');
    }, 100);

    // Animasi fade-out saat pindah halaman
    const navLinks = document.querySelectorAll('a[href]:not([href="#"])');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (this.target === '_blank' || href.startsWith('http')) return;

            e.preventDefault();
            mainContent.classList.remove('visible');
            document.body.classList.add('page-leaving');
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });
});
// Highlight menu yang sesuai halaman aktif
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.menu-item a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active-page');
    }
});
// Klik stiker untuk putar 360°
document.querySelectorAll('.sticker-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.remove('spinning');
        void card.offsetWidth; // reset biar animasi bisa diulang tiap klik
        card.classList.add('spinning');
    });
});

// --- FAQ Accordion (isi-3) ---
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const wasActive = item.classList.contains('active');

        // Tutup semua item lain biar cuma satu yang terbuka (gaya accordion klasik)
        document.querySelectorAll('.faq-item').forEach(el => {
            el.classList.remove('active');
            el.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!wasActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});