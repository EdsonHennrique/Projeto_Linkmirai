const mobileMenuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

mobileMenuBtn.addEventListener('click', () => {
    navList.classList.toggle('show');
});

const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navList.classList.remove('show');
        }
    });
});

const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filterValue = this.getAttribute('data-filter');

        portfolioCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (filterValue === 'todos' || filterValue === cardCategory) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 400);
            }
        });
    });
});

const formContato = document.getElementById('formContato');

formContato.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btnSubmit = this.querySelector('.btn-submit');
    const textoOriginal = btnSubmit.innerHTML;
    
    btnSubmit.innerHTML = 'Enviando... ⏳';
    btnSubmit.style.opacity = '0.7';

    setTimeout(() => {
        alert('Sua mensagem foi enviada com sucesso! Entraremos em contato em breve.');
        this.reset();
        btnSubmit.innerHTML = textoOriginal;
        btnSubmit.style.opacity = '1';
    }, 1500);
});

const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('sucesso')) {
            alert('Mensagem enviada com sucesso! LinkMirai agradece.');
        }