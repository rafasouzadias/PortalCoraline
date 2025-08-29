// ARQUIVO: js/script.js (VERSÃO FINAL COMPLETA E CORRIGIDA)
document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DO SELETOR DE TEMA ---
    const themeToggler = document.getElementById('theme-toggler');
    if (themeToggler) {
        const htmlElement = document.documentElement;
        const getPreferredTheme = () => {
            const storedTheme = localStorage.getItem('theme');
            if (storedTheme) return storedTheme;
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        };
        const setTheme = (theme) => {
            htmlElement.setAttribute('data-bs-theme', theme);
            localStorage.setItem('theme', theme);
        };
        setTheme(getPreferredTheme());
        themeToggler.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-bs-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // --- DADOS DAS FERRAMENTAS DE IA ---
    const aiTools = [
        { name: "ChatGPT", link: "https://chat.openai.com", description: "Um assistente de conversação que responde perguntas, escreve textos e ajuda com estudos, ideias e programação.", category: "texto", logo: "assets/img/logo/chatgpt.png", featured: true, howTo: "1. Acesse o site e crie uma conta. 2. No campo de texto, digite sua pergunta (ex: 'Crie uma legenda para uma foto de praia'). 3. Pressione Enter e aguarde a resposta. Para melhores resultados, seja específico." },
        { name: "Jasper", link: "https://www.jasper.ai", description: "Escreve textos otimizados para marketing, redes sociais, blogs e anúncios com foco em persuasão e SEO.", category: "texto", logo: "assets/img/logo/jasper.png", featured: false, howTo: "1. Escolha um modelo (template) para o tipo de texto que deseja (ex: 'Anúncio de Facebook'). 2. Preencha os campos com informações sobre seu produto ou serviço. 3. Clique em 'Gerar' e a IA criará múltiplas opções de texto persuasivo para você." },
        { name: "DALL·E", link: "https://openai.com/dall-e-2", description: "Gera imagens a partir de descrições de texto, ideal para ilustrações, artes conceituais e criações visuais.", category: "imagem", logo: "assets/img/logo/dalle.webp", featured: true, howTo: "1. No site, encontre a barra de texto. 2. Descreva em detalhes a imagem que você quer criar (ex: 'Um astronauta surfando em uma onda roxa no espaço, estilo cartoon'). 3. Clique em 'Gerar' e explore as opções." },
        { name: "Leonardo.Ai", link: "https://leonardo.ai", description: "Gera imagens para jogos, ilustrações, personagens e assets com alta qualidade visual e estilo artístico.", category: "imagem", logo: "assets/img/logo/leonardo.png", featured: false, howTo: "1. Crie uma conta e acesse a plataforma. 2. Escolha um dos modelos de IA treinados para um estilo específico (ex: 'Pixel Art', 'Fantasia'). 3. Digite sua descrição de imagem e clique em 'Generate' para criar assets prontos para uso." },
        { name: "Sora", link: "https://openai.com/sora", description: "Gera vídeos realistas ou criativos a partir de prompts de texto, simulando cenas em movimento com alta qualidade.", category: "video", logo: "assets/img/logo/sora.jpg", featured: true, howTo: "1. (Ainda em fase de testes) O usuário descreve uma cena em texto (ex: 'Uma mulher estilosa caminha por uma rua de Tóquio à noite'). 2. A IA interpreta o texto e gera um clipe de vídeo em alta definição que corresponde à descrição." },
        { name: "Runway", link: "https://runwayml.com", description: "Gera e edita vídeos com IA, permitindo desde criação de cenas até remoção de fundo e efeitos cinematográficos.", category: "video", logo: "assets/img/logo/runway.png", featured: false, howTo: "1. Faça o upload de um vídeo existente ou comece com um prompt de texto (Text-to-Video). 2. Use as ferramentas de IA no menu para aplicar efeitos, remover objetos, ou gerar novas cenas. 3. Exporte o vídeo final editado." },
        { name: "ElevenLabs", link: "https://www.elevenlabs.io", description: "Transforma texto em voz com entonação natural e realista, ideal para narrativas, dublagens e criação de personagens.", category: "audio", logo: "assets/img/logo/elevenlabs.png", featured: false, howTo: "1. Digite ou cole o texto que deseja converter em áudio. 2. Escolha uma das vozes pré-definidas ou clone a sua própria. 3. Clique em 'Generate' para criar o arquivo de áudio, que pode ser baixado em MP3." },
        { name: "GitHub Copilot", link: "https://github.com/features/copilot", description: "Sugere códigos em tempo real enquanto você programa, acelerando o desenvolvimento em diversas linguagens.", category: "dev", logo: "assets/img/logo/github-copilot.png", featured: true, howTo: "1. Instale a extensão do GitHub Copilot no seu editor de código (VS Code, JetBrains, etc.). 2. Comece a programar. A IA analisará o contexto e sugerirá linhas de código ou funções inteiras. 3. Pressione 'Tab' para aceitar a sugestão." },
        { name: "AI Dungeon", link: "https://play.aidungeon.io", description: "Cria aventuras por texto em tempo real, onde você digita ações e a história é gerada dinamicamente com IA.", category: "jogos", logo: "assets/img/logo/ai-dungeon.png", featured: false, howTo: "1. Escolha um cenário para sua aventura (fantasia, mistério, etc.). 2. A IA descreverá a cena. Você digita o que seu personagem faz ou diz (ex: 'Eu abro a porta de madeira'). 3. A história se desenrola com base nas suas ações." },
        { name: "Ludo.ai", link: "https://www.ludo.ai", description: "Gera ideias de jogos, personagens e histórias com IA, auxiliando desenvolvedores no processo criativo.", category: "jogos", logo: "assets/img/logo/ludo-ai.png", featured: false, howTo: "1. Na plataforma, escolha o que você precisa gerar (ex: 'Game Concept'). 2. Insira palavras-chave ou uma breve descrição (ex: 'Jogo de quebra-cabeça com tema de gatos'). 3. A IA gerará várias ideias, mecânicas e conceitos para inspirar seu projeto." }
    ];

    const featuredWrapper = document.getElementById('featured-wrapper');
    const toolGrid = document.getElementById('tool-grid');
    const filterButtonsContainer = document.getElementById('filter-buttons');
    const typewriterElement = document.getElementById('typewriter');
    const toolModalBootstrap = document.getElementById('tool-modal-bootstrap');
    const toolModal = toolModalBootstrap ? new bootstrap.Modal(toolModalBootstrap) : null;

    // --- LÓGICA DA PÁGINA INICIAL ---
    if (toolGrid) {
        // Função para criar os cards de ferramentas e destaques
        const renderTools = () => {
            toolGrid.innerHTML = '';
            featuredWrapper.innerHTML = '';
            aiTools.forEach((tool, index) => {
                const toolCardHTML = `
                    <div class="card h-100 text-center tool-card" data-index="${index}">
                        <div class="card-img-container">
                             <img src="${tool.logo}" class="card-img-top" alt="Logo ${tool.name}">
                        </div>
                         <div class="card-body">
                            <h5 class="card-title fs-6">${tool.name}</h5>
                        </div>
                    </div>`;

                if (tool.featured) {
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    slide.innerHTML = toolCardHTML;
                    featuredWrapper.appendChild(slide);
                }
                const col = document.createElement('div');
                col.className = 'col-6 col-sm-4 col-md-3 col-lg-2 tool-col';
                col.dataset.category = tool.category;
                col.innerHTML = toolCardHTML;
                toolGrid.appendChild(col);

                if ((index + 1) % 4 === 0 && index < aiTools.length - 1) {
                    const adCol = document.createElement('div');
                    adCol.className = 'col-6 col-sm-4 col-md-3 col-lg-2';
                    adCol.innerHTML = `<div class="card h-100 ad-card"><span class="ad-label">Publicidade</span><span class="ad-placeholder">Anúncio (300x250)</span></div>`;
                    toolGrid.appendChild(adCol);
                }
            });
        };

        // Função para criar os botões de filtro dinamicamente
        const renderFilterButtons = () => {
            const categories = [...new Set(aiTools.map(tool => tool.category))];
            const categoryNames = { texto: "Texto", imagem: "Imagem", video: "Vídeo", audio: "Áudio", jogos: "Jogos", dev: "Programação" };
            
            filterButtonsContainer.innerHTML = '<button class="btn btn-primary filter-btn active" data-filter="all">Todas</button>';
            categories.forEach(category => {
                const btn = document.createElement('button');
                btn.className = 'btn btn-outline-secondary filter-btn';
                btn.dataset.filter = category;
                btn.textContent = categoryNames[category] || category;
                filterButtonsContainer.appendChild(btn);
            });
        };

        // Adiciona a lógica de clique aos botões de filtro
        filterButtonsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                const currentActive = document.querySelector('.filter-btn.active');
                if (currentActive) {
                    currentActive.classList.remove('active', 'btn-primary');
                    currentActive.classList.add('btn-outline-secondary');
                }
                e.target.classList.add('active', 'btn-primary');
                e.target.classList.remove('btn-outline-secondary');
                
                const filter = e.target.dataset.filter;
                document.querySelectorAll('.tool-col').forEach(col => {
                    col.style.display = (filter === 'all' || col.dataset.category === filter) ? 'block' : 'none';
                });
            }
        });
        
        // Inicializa o Swiper
        new Swiper('.featured-swiper', {
            loop: true, slidesPerView: 2, spaceBetween: 10,
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            breakpoints: { 640: { slidesPerView: 3, spaceBetween: 20 }, 1024: { slidesPerView: 5, spaceBetween: 30 } }
        });

        // Inicializa o Typewriter
        if (typewriterElement) {
            const text = "Seu Diretório de Ferramentas de IA.";
            let i = 0;
            const type = () => { if (i < text.length) { typewriterElement.textContent += text.charAt(i); i++; setTimeout(type, 100); } };
            type();
        }

        // Executa as funções de renderização
        renderTools();
        renderFilterButtons();
    }
    
    // --- LÓGICA GLOBAL (FUNCIONA EM TODAS AS PÁGINAS) ---
    
    // Lógica para abrir o Modal
    const openModal = (index) => {
        const tool = aiTools[index];
        document.getElementById('modal-tool-name-header').textContent = tool.name;
        document.getElementById('modal-logo-container').innerHTML = `<img src="${tool.logo}" class="img-fluid" alt="Logo ${tool.name}">`;
        document.getElementById('modal-description').textContent = tool.description;
        document.getElementById('modal-how-to').textContent = tool.howTo;
        document.getElementById('modal-link').href = tool.link;
        if(toolModal) toolModal.show();
    };

    // Adiciona o listener de clique para abrir o modal
    document.body.addEventListener('click', (e) => {
        const card = e.target.closest('.tool-card');
        if (card) { openModal(card.dataset.index); }
    });

    // Lógica do Banner de Cookies
    const cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) {
        const cookieAcceptBtn = document.getElementById('cookie-accept-btn');
        const cookieConsentKey = 'cookieConsentGiven';
        if (!localStorage.getItem(cookieConsentKey)) {
            cookieBanner.classList.add('visible');
        }
        cookieAcceptBtn.addEventListener('click', () => {
            localStorage.setItem(cookieConsentKey, 'true');
            cookieBanner.classList.remove('visible');
        });
    }

    // Lógica do Formulário de Contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const formStatus = document.getElementById('form-status');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            if (name && email && message) { formStatus.textContent = 'Obrigado! (Envio simulado)'; formStatus.style.color = 'lightgreen'; contactForm.reset(); } 
            else { formStatus.textContent = 'Por favor, preencha todos os campos.'; formStatus.style.color = 'crimson'; }
        });
    }
});