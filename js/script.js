const track = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

//Bei Klick eine sichtbare Breite nach rechts oder links scrollen
nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
});


// Burger-Menü für Handy & Tablet
const burgerBtn = document.querySelector('.burger-btn');
const mainNav = document.getElementById('main-nav');

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burgerBtn.classList.toggle('open', isOpen);
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Menü automatisch schließen, sobald ein Link angetippt wird
    mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            burgerBtn.classList.remove('open');
            burgerBtn.setAttribute('aria-expanded', 'false');
        });
    });
}
