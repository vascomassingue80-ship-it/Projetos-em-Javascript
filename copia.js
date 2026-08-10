const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;
let timer;

function update(direction) {
    const currentItem = document.querySelector('.item.active');
    const currentDot = document.querySelector('.dot.active');

    if (currentItem) currentItem.classList.remove('active');
    if (currentDot) currentDot.classList.remove('active');

    if (direction > 0) {
        active = active + 1;
        if (active === total) active = 0;
    } else {
        active = active - 1;
        if (active < 0) active = total - 1;
    }

    items[active].classList.add('active');
    dots[active].classList.add('active');

    numberIndicator.textContent = String(active + 1).padStart(2, '0');

    clearInterval(timer);
    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        update(1);
    }, 5000);
}

prevButton.addEventListener('click', () => update(-1));
nextButton.addEventListener('click', () => update(1));

startTimer();
