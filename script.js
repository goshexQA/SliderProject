'use strict';

/* ============================================================
   1. ЕДИНАЯ СТРУКТУРА ДАННЫХ (массив объектов)
   Порядок слайдов = порядок ссылок в макете.
============================================================ */
const slidesData = [
    {
        projectName: 'Rostov-on-Don, Admiral',
        city: 'Rostov-on-Don<br>LCD admiral',
        area: '81 m2',
        repairTime: '3.5 months',
        repairCost: 'Upon request',
        image: 'images/slide-1.jpg'
    },
    {
        projectName: 'Sochi Thieves',
        city: 'Sochi<br>Thieves',
        area: '105 m2',
        repairTime: '4 months',
        repairCost: 'Upon request',
        image: 'images/slide-2.jpg'
    },
    {
        projectName: 'Rostov-on-Don Patriotic',
        city: 'Rostov-on-Don<br>Patriotic',
        area: '93 m2',
        repairTime: '3 months',
        repairCost: 'Upon request',
        image: 'images/slide-3.jpg'
    }
];

/* ============================================================
   2. СОСТОЯНИЕ И DOM-ССЫЛКИ
============================================================ */
let currentIndex = 0;
const totalSlides = slidesData.length;

const linksContainer = document.getElementById('sliderLinks');
const dotsContainer  = document.getElementById('sliderDots');
const imageEl        = document.getElementById('sliderImage');
const cityEl         = document.getElementById('cityValue');
const areaEl         = document.getElementById('areaValue');
const timeEl         = document.getElementById('timeValue');
const costEl         = document.getElementById('costValue');
const prevBtn        = document.getElementById('prevBtn');
const nextBtn        = document.getElementById('nextBtn');

/* ============================================================
   3. ИНИЦИАЛИЗАЦИЯ — генерируем ссылки и точки из данных
============================================================ */
function initSlider() {
    slidesData.forEach((slide, index) => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = 'slider__link';
        link.textContent = slide.projectName;
        link.dataset.index = index;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(index);
        });
        linksContainer.appendChild(link);

        const dot = document.createElement('button');
        dot.className = 'slider__dot';
        dot.type = 'button';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    updateSlider(currentIndex);
}

/* ============================================================
   4. ЕДИНАЯ УНИВЕРСАЛЬНАЯ ФУНКЦИЯ ОБНОВЛЕНИЯ
============================================================ */
function updateSlider(index) {
    const data = slidesData[index];

    imageEl.classList.add('slider__image--fading');
    setTimeout(() => {
        imageEl.src = data.image;
        imageEl.alt = data.projectName;
        imageEl.addEventListener('load', () => {
            imageEl.classList.remove('slider__image--fading');
        }, { once: true });
        setTimeout(() => imageEl.classList.remove('slider__image--fading'), 400);
    }, 200);

    cityEl.innerHTML = data.city;
    areaEl.textContent = data.area;
    timeEl.textContent = data.repairTime;
    costEl.textContent = data.repairCost;

    linksContainer.querySelectorAll('.slider__link').forEach((link) => {
        link.classList.toggle('slider__link--active', Number(link.dataset.index) === index);
    });

    dotsContainer.querySelectorAll('.slider__dot').forEach((dot) => {
        dot.classList.toggle('slider__dot--active', Number(dot.dataset.index) === index);
    });
}

/* ============================================================
   5. КОЛЬЦЕВАЯ ЛОГИКА
============================================================ */
function goToSlide(index) {
    currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    updateSlider(currentIndex);
}

prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  goToSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
});

document.addEventListener('DOMContentLoaded', initSlider);