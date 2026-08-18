document.addEventListener("DOMContentLoaded", () => {
    // 1. GESTÃO DE ABAS
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const target = button.getAttribute("aria-controls");

            tabButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });

            tabContents.forEach(content => {
                content.classList.remove("active");
            });

            button.classList.add("active");
            button.setAttribute("aria-selected", "true");
            document.getElementById(target).classList.add("active");
        });
    });

    // 2. ACESSIBILIDADE: CONTROLE DE FONTE E ALTO CONTRASTE
    let currentFontSize = 16;
    const body = document.body;

    document.getElementById("btn-increase-font").addEventListener("click", () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            body.style.fontSize = `${currentFontSize}px`;
        }
    });

    document.getElementById("btn-decrease-font").addEventListener("click", () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            body.style.fontSize = `${currentFontSize}px`;
        }
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
        body.classList.toggle("high-contrast");
    });

    // 3. CARROSSEL VIA ARRAY DE OBJETOS
    const depoimentos = [
        {
            texto: "Após a implementação dos protocolos, os casos relatados de agressão verbal diminuíram radicalmente em nossa instituição.",
            autor: "Profa. Mariana Silva - Diretora Pedagógica"
        },
        {
            texto: "O canal anônimo trouxe tranquilidade para os alunos que antes tinham receio de relatar abusos.",
            autor: "Carlos Eduardo - Psicólogo Escolar"
        },
        {
            texto: "A formação oferecida transformou o clima da sala de aula e a integração entre os próprios estudantes.",
            autor: "Fernanda Lima - Mãe de Aluno"
        }
    ];

    let currentSlide = 0;
    const carouselContainer = document.getElementById("carousel-container");

    function renderSlide(index) {
        const item = depoimentos[index];
        carouselContainer.innerHTML = `
            <div class="testimonial-item">
                <p>"${item.texto}"</p>
                <span>— ${item.autor}</span>
            </div>
        `;
    }

    document.getElementById("next-slide").addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % depoimentos.length;
        renderSlide(currentSlide);
    });

    document.getElementById("prev-slide").addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + depoimentos.length) % depoimentos.length;
        renderSlide(currentSlide);
    });

    renderSlide(currentSlide);

    // 4. ACORDEÃO (FAQ) VIA ARRAY DE OBJETOS
    const faqData = [
        {
            pergunta: "O que caracteriza juridicamente o bullying escolar?",
            resposta: "De acordo com a Lei 13.185/2015, caracteriza-se como intimidação sistemática todo ato de violência física ou psicológica, intencional e repetitivo, praticado sem motivação evidente por indivíduo ou grupo."
        },
        {
            pergunta: "Como a escola pode ser responsabilizada?",
            resposta: "Instituições de ensino têm a obrigação legal de implementar medidas de conscientização, prevenção e combate à intimidação sistemática, devendo estabelecer protocolos claros de mediação."
        },
        {
            pergunta: "O programa atende a colégios públicos e particulares?",
            resposta: "Sim. A metodologia é flexível e adaptável para diferentes portes de instituições de ensino básico, fundamental e médio."
        }
    ];

    const accordionContainer = document.getElementById("accordion-container");

    faqData.forEach((item, index) => {
        const accItem = document.createElement("div");
        accItem.classList.add("accordion-item");

        accItem.innerHTML = `
            <button class="accordion-header" aria-expanded="false">
                ${item.pergunta}
                <span>+</span>
            </button>
            <div class="accordion-body">
                <p>${item.resposta}</p>
            </div>
        `;

        const headerBtn = accItem.querySelector(".accordion-header");
        headerBtn.addEventListener("click", () => {
            const isActive = accItem.classList.contains("active");
            
            document.querySelectorAll(".accordion-item").forEach(el => {
                el.classList.remove("active");
                el.querySelector(".accordion-header span").textContent = "+";
            });

            if (!isActive) {
                accItem.classList.add("active");
                headerBtn.querySelector("span").textContent = "-";
            }
        });

        accordionContainer.appendChild(accItem);
    });
});