// Menu Mobile Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animação do hamburguer
    const spans = menuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Header Background on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(172, 51, 34, 1)'; // vermelho sólido
    } else {
        header.style.background = 'rgba(172, 51, 34, 0.95)'; // vermelho levemente transparente
    }
});

// Modal de Peças
const pecasData = {
    1: {
        titulo: 'Cala Boca já Morreu',
        ano: 2025,
        sinopse: 'A clássica história de amor de Shakespeare ganha vida em nossa interpretação moderna. Dois jovens de famílias rivais desafiam o destino em nome do amor verdadeiro.',
        elenco: [
            'Alicia (Suicida)',
            'Angelina (Dona do Boteco)',
            'Brisa (Marcelona)',
            'Camila (Religiosa)',
            'Duda (Proletariada)',
            'Eduardo (Cunhado)',
            'Elisa (Zóe)',
            'Fernanda (Marisinha)',
            'Giovanni (Antônio)',
            'Grazi, Luisa & Machadinho (Entrevistadoras)',
            'Isa Panegassi  & Roberta  Prof. (Viúva)',
            'Livia Forner (Selma)',
            'Luís (Locutor)',
            'Luka (Popular)',
            'Marce (Maria)',
            'Matheus (João)',
            'Renan (Lico)'
        ],
        direcao: [
            ' Babi',
            ' Guilherme Bim  Prof.',
            ' Mirella',
            ' Rafa'
        ],
        staff: [
            'Echy Raissa',
            'Erika',
            'Gi Andrade',
            'Gui Assis',
            'Ju Costa',
            'Liv Fattore',
            'Lucy',
            'Vic Maiorino'
        ],
        fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    },
    2: {
        titulo: 'A Megera (In)Domada',
        ano: 2024,
        sinopse: 'Uma viagem mágica pelo mundo fantástico de Lewis Carroll. Alice cai na toca do coelho e descobre um universo de personagens excêntricos e aventuras surreais.',
        elenco: [
            'Alicia & Larissa (Matilde)',
            'Ana Laura (Bianca)',
            'Angelina & Isa Panegassi (Abgail)',
            'Bhia & Joice (Catarina)',
            'Caio (Petrúquio)',
            'Cecília & Isah Lobato (Lena)',
            'Danilo (Atílio)',
            'Giovanni (Francisco)',
            'Lohany (Professora)',
            'Luis (Joaquim)',
            'Maria Eduarda & Lívia Forner (Vicentina)',
            'Sarah (Viúva)'
        ],
        direcao: [
            'Babi',
            'Guilherme Bim  Prof.',
            'Marcela Vixineschi',
            'Manu Fatureto'
        ],
        staff: [
            'Andressa Guimarães',
            'Duda Shimidt',
            'Gui Assis',
            'Liv Fattore',
            'Lucas Castro',
            'Rafa'
        ],
        fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    },
    3: {
        titulo: 'A Tela e a Cela',
        ano: 2023,
        sinopse: 'A obra-prima de Ariano Suassuna ganha o palco com humor e crítica social. João Grilo e Chicó enfrentam situações hilárias no sertão nordestino.',
        elenco: [
            'Ana Julia (Rosa)',
            'Angelina',
            'Bhia (Maria)',
            'Breno (Delegado Palhares)',
            'Bruno Morrinho (Inspetor Jonas)',
            'Caio (Vlad)',
            'Carol Reatti',
            'Clara Vieira',
            'Derrota (Edileusa)',
            'Duda Bouzon (Dona Gracinda)',
            'Evellyn Magalhães (Dona Edwirges)',
            'Gaby Vianna',
            'Isah Lobato (Fran)',
            'Jão Lukas (Edinaldo)',
            'Joice Cosmo',
            'Larissa Romano (Natália)',
            'Lê Mendonça (Marta)',
            'Luis (Mauro Roberto/Pedro)',
            'Manu Fatureto (Virges Calado)',
            'Nando (Inspetor Costa)',
            'Nathan Carvalho (Doutor Miranda)',
            'Pedro (Raimundo)',
            'Rebecca',
            'Tom Cruz'
        ],
        direcao: [
            'Gaby Vianna',
            'Guilherme Bim Prof.',
            'Marcela Vixineschi'
        ],
        staff: [
            'Andressa Guimarães',
            'Duda Shimidt',
            'Lucas Castro',
            'Rubia Costa e Yasmin Porto'
        ],
fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    },
    4: {
        titulo: 'Sonho de Uma Noite de Verão',
        ano: 2020,
        sinopse: 'A comédia romântica de Shakespeare transporta o público para uma floresta encantada, onde fadas, amantes e artesãos se encontram em uma noite mágica.',
        elenco: ['Amanda Rocha (Titânia)', 'Gabriel Lima (Oberon)', 'Fernanda Silva (Puck)', 'Thiago Costa (Bottom)'],
        fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    },
    5: {
        titulo: 'O Pequeno Príncipe',
        ano: 2019,
        sinopse: 'A emocionante jornada do Pequeno Príncipe pelos planetas, em busca do sentido da vida e do amor. Uma adaptação teatral que encanta crianças e adultos.',
        elenco: ['Miguel Santos (Pequeno Príncipe)', 'Laura Mendes (Rosa)', 'Daniel Oliveira (Raposa)', 'Sofia Lima (Aviador)'],
        fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    },
    6: {
        titulo: 'Chapeuzinho Vermelho',
        ano: 2018,
        sinopse: 'Uma releitura moderna do conto clássico, com elementos de comédia e suspense. Chapeuzinho enfrenta o lobo mau em uma floresta cheia de surpresas.',
        elenco: ['Isabella Costa (Chapeuzinho)', 'Bruno Silva (Lobo Mau)', 'Camila Santos (Vovó)', 'André Lima (Caçador)'],
        fotos: [
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400',
            '/placeholder.svg?height=300&width=400'
        ]
    }
};

const modal = document.getElementById('pecaModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');

document.querySelectorAll('.peca-card').forEach(card => {
    card.addEventListener('click', () => {
        const pecaId = card.getAttribute('data-peca');
        const peca = pecasData[pecaId];
        
        modalBody.innerHTML = `
            <h2 style="color: var(--primary); margin-bottom: 10px;">${peca.titulo}</h2>
            <p style="color: var(--gray); margin-bottom: 30px; font-size: 1.1rem;">Ano: ${peca.ano}</p>
    
            <h3 style="color: var(--primary); margin-bottom: 15px;">Sinopse</h3>
            <p style="line-height: 1.8; margin-bottom: 30px; font-size: 1.1rem;">${peca.sinopse}</p>
    
            <h3 style="color: var(--primary); margin-bottom: 15px;">Elenco Principal</h3>
            <ul style="margin-bottom: 30px; line-height: 2; margin-left: 0; padding-left: 0; list-style-position: inside;">
                ${peca.elenco.map(ator => `<li style="font-size: 1.1rem;">${ator}</li>`).join('')}
            </ul>

            ${peca.direcao ? `
            <div style="margin-bottom: 20px;">
                <strong style="color: var(--primary);">Direção:</strong>
                <span style="font-size: 1.1rem; color: var(--dark); margin-left: 8px;">${peca.direcao}</span>
            </div>
            ` : ''}

            ${peca.staff && peca.staff.length ? `
            <div style="margin-bottom: 30px;">
                <strong style="color: var(--primary);">Staff:</strong>
                <span style="font-size: 1.1rem; color: var(--dark); margin-left: 8px;">
                ${peca.staff.join(', ')}
                </span>
            </div>
            ` : ''}

            <h3 style="color: var(--primary); margin-bottom: 15px;">Galeria de Fotos</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                ${peca.fotos.map(foto => `
                    <img src="${foto}" alt="${peca.titulo}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px;">
                `).join('')}
            </div>
            `;
        
        modal.style.display = 'block';
    });
});

modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Filtro da Galeria
const tabBtns = document.querySelectorAll('.tab-btn');
const galeriaItems = document.querySelectorAll('.galeria-item');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active de todos os botões
        tabBtns.forEach(b => b.classList.remove('active'));
        // Adiciona active ao botão clicado
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category');
        
        galeriaItems.forEach(item => {
            if (category === 'todos' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Formulário de Contato
const contatoForm = document.getElementById('contatoForm');

contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Aqui você pode adicionar a lógica para enviar o formulário
    // Por enquanto, apenas mostramos um alerta
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve através do e-mail ${email}.`);
    
    contatoForm.reset();
});

// Animação de elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos para animar
document.querySelectorAll('.funcao-card, .peca-card, .relato-card, .timeline-item, .galeria-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});