// script.js

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. ACESSIBILIDADE: CONTROLE DE FONTE E ALTO CONTRASTE --- */
    let currentFontSize = 16;
    const btnIncrease = document.getElementById('btn-increase-font');
    const btnDecrease = document.getElementById('btn-decrease-font');
    const btnContrast = document.getElementById('btn-contrast');

    if (btnIncrease && btnDecrease) {
        btnIncrease.addEventListener('click', () => adjustFontSize(1));
        btnDecrease.addEventListener('click', () => adjustFontSize(-1));
    }

    function adjustFontSize(delta) {
        let novaFonte = currentFontSize + delta;
        if (novaFonte >= 12 && novaFonte <= 24) {
            currentFontSize = novaFonte;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    }

    if (btnContrast) {
        btnContrast.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
        });
    }

    /* --- 2. GERENCIAMENTO DAS ABAS INTERATIVAS --- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(panel => panel.classList.remove('active'));

            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* --- 3. CARROSSEL DE DEPOIMENTOS (RENDERIZADO VIA ARRAY) --- */
    const depoimentos = [
        {
            texto: "A implementação do projeto mudou completamente o clima no nosso colégio. Conseguimos agir antes que conflitos verbais se tornassem graves.",
            autor: "Profa. Maria Helena Ramos",
            cargo: "Diretora Pedagógica - Colégio Horizonte"
        },
        {
            texto: "O treinamento com a equipe docente deu ferramentas práticas. Hoje os professores sabem como intervir com empatia e segurança jurídica.",
            autor: "Carlos Eduardo Mendes",
            cargo: "Coordenador de Ensino Fundamental"
        },
        {
            texto: "Os alunos engajaram de forma impressionante nas oficinas. O Cyberbullying reduziu drasticamente nos grupos de conversa da turma.",
            autor: "Dra. Luciana Freitas",
            cargo: "Psicóloga Escolar"
        }
    ];

    const carouselTrack = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentIndex = 0;

    function renderCarousel() {
        if (!carouselTrack) return;
        carouselTrack.innerHTML = depoimentos.map(dep => `
            <div class="testimonial-card">
                <p class="testimonial-quote">"${dep.texto}"</p>
                <div class="testimonial-author">${dep.autor}</div>
                <div class="testimonial-role">${dep.cargo}</div>
            </div>
        `).join('');
    }

    function updateCarousel() {
        if (!carouselTrack) return;
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % depoimentos.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + depoimentos.length) % depoimentos.length;
            updateCarousel();
        });
    }

    /* --- 4. ACORDEÃO FAQ (RENDERIZADO VIA ARRAY) --- */
    const faqData = [
        {
            pergunta: "Como o programa atende à Lei Federal nº 13.185?",
            resposta: "O programa estrutura todos os relatórios de diagnóstico, planos de prevenção e capacitações exigidos pela legislação sobre Intimidação Sistemática, deixando a escola 100% em conformidade jurídica."
        },
        {
            pergunta: "Qual é a duração recomendada do projeto na escola?",
            resposta: "O ciclo completo é anual, incluindo diagnóstico inicial, workshops trimestrais com alunos, capacitação continuada para professores e relatórios de acompanhamento."
        },
        {
            pergunta: "O programa atende a casos de Cyberbullying?",
            resposta: "Sim. Possuímos módulos específicos voltados para etiqueta digital, uso responsável de redes sociais e prevenção da violência virtual."
        },
        {
            pergunta: "Como os pais são envolvidos no processo?",
            resposta: "Oferecemos palestras direcionadas às famílias com orientações sobre como identificar sinais em casa e como manter um diálogo aberto com a escola."
        }
    ];

    const accordionContainer = document.getElementById('accordion-container');

    function renderAccordion() {
        if (!accordionContainer) return;
        accordionContainer.innerHTML = faqData.map((item, index) => `
            <div class="accordion-item">
                <button class="accordion-header" data-index="${index}">
                    <span>${item.pergunta}</span>
                    <span class="accordion-icon">+</span>
                </button>
                <div class="accordion-body" id="faq-body-${index}">
                    <p>${item.resposta}</p>
                </div>
            </div>
        `).join('');

        const headers = accordionContainer.querySelectorAll('.accordion-header');
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const index = header.getAttribute('data-index');
                const body = document.getElementById(`faq-body-${index}`);
                const isOpen = body.classList.contains('open');

                document.querySelectorAll('.accordion-body').forEach(b => {
                    b.classList.remove('open');
                    b.style.maxHeight = null;
                });
                document.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));

                if (!isOpen) {
                    header.classList.add('active');
                    body.classList.add('open');
                    body.style.maxHeight = body.scrollHeight + "px";
                }
            });
        });
    }

    /* --- INICIALIZAÇÃO DE COMPONENTES --- */
    renderCarousel();
    renderAccordion();
});