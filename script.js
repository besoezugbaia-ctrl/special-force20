
function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent = now.toLocaleTimeString('en-US', { hour12: true });
}
setInterval(updateClock, 1000);
updateClock();

let index = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const slider = document.getElementById('slider');

function showSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    index = (n + slides.length) % slides.length;
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

let autoSlide = setInterval(() => showSlide(index + 1), 3000);

slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
slider.addEventListener('mouseleave', () => autoSlide = setInterval(() => showSlide(index + 1), 3000));

dots.forEach(dot => {
    dot.addEventListener('click', () => showSlide(parseInt(dot.dataset.index)));
});

function updateCountdown() {
    const target = new Date("May 22, 2026 20:00:00").getTime();
    const now = new Date().getTime();
    const diff = target - now;

    if (diff <= 0) {
        document.getElementById('countdown').textContent = "ლექცია დაიწყო!";
    } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('countdown').textContent = `მომდევნო ლექციამდე: ${d}დ, ${h}ს, ${m}წ`;
    }
}
setInterval(updateCountdown, 60000);
updateCountdown();