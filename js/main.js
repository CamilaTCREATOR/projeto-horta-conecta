document.addEventListener('DOMContentLoaded', function() {

    // --- LÓGICA DO MENU RESPONSIVO (HAMBÚRGUER) ---
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mainMenu = document.getElementById('main-menu');

    if (menuToggle && mainMenu) {
        menuToggle.addEventListener('click', function() {
            mainMenu.classList.toggle('menu-open');
        });
    }

    // --- LÓGICA DOS CONTADORES ANIMADOS ---
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerText = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    const impactSection = document.querySelector('.impact');
    if (impactSection) {
        const observer = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const familiesElement = document.getElementById('families-helped');
                    const foodElement = document.getElementById('food-donated');
                    const volunteersElement = document.getElementById('volunteers');
                    
                    animateValue(familiesElement, 0, 47, 2000);
                    animateValue(foodElement, 0, 320, 2000);
                    animateValue(volunteersElement, 0, 25, 2000);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(impactSection);
    }
    
    // --- LÓGICA DO FORMULÁRIO ---
    const volunteerForm = document.getElementById('volunteer-form');
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o recarregamento da página
            alert('Obrigado por se inscrever! Entraremos em contato em breve.');
            volunteerForm.reset(); // Limpa o formulário
        });
    }

    // --- LÓGICA DO MODAL PIX ---
    const donateButton = document.getElementById('donate-button');
    const pixModal = document.getElementById('pix-modal');
    const closeModalButton = document.getElementById('close-modal');

    if (donateButton && pixModal && closeModalButton) {
        donateButton.addEventListener('click', function() {
            pixModal.style.display = 'flex';
            setTimeout(() => pixModal.classList.add('modal-open'), 10);
        });

        const closeModal = function() {
            pixModal.classList.remove('modal-open');
            setTimeout(() => pixModal.style.display = 'none', 300);
        };

        closeModalButton.addEventListener('click', closeModal);
        pixModal.addEventListener('click', function(event) {
            if (event.target === pixModal) {
                closeModal();
            }
        });
    }

    // Máscara para CPF: 000.000.000-00
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '').slice(0, 11);
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    }

    // Máscara para Telefone: (00) 00000-0000
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '').slice(0, 11);
            value = value.replace(/^(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
        });
    }

    // Máscara para CEP: 00000-000
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '').slice(0, 8);
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
        });
    }
});

