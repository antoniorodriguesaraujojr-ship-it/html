const prevbutton = document.getElementById('prev')
const nextbutton = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')
const numberIndicator = document.querySelector('.numbers')
const list = document.querySelector('.list')



let active = 0;
const total = items.length
let timer;


function update(direction) {
    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')


    if (direction > 0) {
        active = active + 1

        if (active === total) {
            active = 0
        }


    } else if (direction < 0) {
        active = active - 1

        if (active < 0) {
            active = total - 1
        }
    }



    items[active].classList.add('active')
    dots[active].classList.add('active')



numberIndicator.textContent = String(active +1).padStart(2,'0')

}
function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        update(1);
    }, 5000);
}

prevbutton.addEventListener('click', function () {
    update(-1);
    startTimer();
});

nextbutton.addEventListener('click', function () {
    update(1);
    startTimer();
});

startTimer();

// Lógica dos Modais "Saiba Mais"
const saibaMaisBtns = document.querySelectorAll('.btn[data-modal]');
const closeBtns = document.querySelectorAll('.modal-close');
const modalOverlays = document.querySelectorAll('.modal-overlay');

// Abrir Modal e Pausar Autoplay
saibaMaisBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('modal-active');
            clearInterval(timer); // Pausa o carrossel automático
        }
    });
});

// Fechar Modal e Retomar Autoplay
function closeModal(modal) {
    modal.classList.remove('modal-active');
    startTimer(); // Retoma o carrossel automático
}

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        closeModal(btn.closest('.modal-overlay'));
    });
});

// Fechar ao clicar fora do card
modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal(overlay);
        }
    });
});
