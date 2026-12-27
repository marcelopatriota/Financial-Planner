$(document).ready(function() {
    
    // 1. Controle do Menu Mobile (Botão Hambúrguer)
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x'); // Troca o ícone de hambúrguer para o "X"
    });

    // 2. Navegação Âncora (Smooth Scroll) ao clicar nos links do menu
    $('nav a, #mobile_nav_list a').on('click', function(e) {
        e.preventDefault(); // Evita o pulo seco padrão do HTML
        
        const targetId = $(this).attr('href'); // Identifica a seção de destino (ex: #menu)
        // Calcula a posição do elemento na tela, descontando 90px para o header fixo não cobrir o título
        const targetPosition = $(targetId).offset().top - 90; 

        // Executa a rolagem suave com duração de 800 milissegundos
        $('html, body').animate({
            scrollTop: targetPosition
        }, 800);

        // Se o menu mobile estiver aberto, fecha automaticamente após o clique
        if ($('#mobile_menu').hasClass('active')) {
            $('#mobile_menu').removeClass('active');
            $('#mobile_btn').find('i').removeClass('fa-x');
        }
    });

    // 3. Sombra no Header e Scrollspy exato para Início, Processo, Planejador, Insights e Biblioteca
const header = $('header');
const navLinks = $('#nav_list .nav-item a');
const navTargets = [
    'home',
    'menu',
    'planner',
    'insights',
    'biblioteca'
];

function activateNavById(sectionId) {
    $('#nav_list .nav-item').removeClass('active');
    const activeLink = $('#nav_list .nav-item a').filter(function () {
        const href = $(this).attr('href') || '';
        return href === '#' + sectionId || href.endsWith('#' + sectionId);
    });
    activeLink.closest('.nav-item').addClass('active');
}

function updateHeaderAndSpy() {
    const scrollTop = $(window).scrollTop();
    const headerHeight = header.outerHeight() || 90;

    if (scrollTop <= 0) {
        header.css('box-shadow', 'none');
    } else {
        header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
    }

    // Se chegou ao fim da página, destaca Biblioteca
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        activateNavById('biblioteca');
        return;
    }

    const triggerLine = scrollTop + headerHeight + 80;
    let currentId = 'home';

    navTargets.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerLine) {
            currentId = id;
        }
    });

    activateNavById(currentId);
}

// Atualiza imediatamente ao clicar no menu desktop
navLinks.on('click', function () {
    const href = $(this).attr('href') || '';
    const hashIndex = href.indexOf('#');
    if (hashIndex !== -1) {
        const sectionId = href.slice(hashIndex + 1);
        if (navTargets.includes(sectionId)) {
            activateNavById(sectionId);
        }
    }
});

const isHomePage = document.getElementById('planner') !== null && document.getElementById('insights') !== null;

function updateHeaderShadow() {
    const scrollTop = $(window).scrollTop();
    if (scrollTop <= 0) {
        header.css('box-shadow', 'none');
    } else {
        header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
    }
}

if (isHomePage) {
    // Atualiza imediatamente ao clicar no menu desktop
    navLinks.on('click', function () {
        const href = $(this).attr('href') || '';
        const hashIndex = href.indexOf('#');
        if (hashIndex !== -1) {
            const sectionId = href.slice(hashIndex + 1);
            if (navTargets.includes(sectionId)) {
                activateNavById(sectionId);
            }
        }
    });

    $(window).on('scroll resize', updateHeaderAndSpy);
    updateHeaderAndSpy();
} else {
    // Nas páginas de artigos (consorcio.html, selic.html), mantém apenas a sombra do header
    // e preserva o item marcado como .active no HTML (Insights)
    $(window).on('scroll', updateHeaderShadow);
    updateHeaderShadow();
}

// 4. Animações de Aparição Suave (ScrollReveal)
    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '50px',
        duration: 1000,
        delay: 200,
        reset: false // false garante que a animação ocorra apenas na primeira leitura
    }); // <-- A chave fechada corretamente aqui!

    // Animações Intercaladas (Textos e Imagens da área "O Processo")
    sr.reveal('h2', { delay: 200, origin: 'top', distance: '30px' });
    sr.reveal('.texto', { delay: 300, origin: 'left', distance: '60px' });
    sr.reveal('.imagem', { delay: 400, origin: 'right', distance: '60px' });
    
    // Animações da Biblioteca, Audible e Kindle
    sr.reveal('.book-card', { delay: 300, origin: 'bottom', interval: 200 });
    sr.reveal('.audible-banner', { delay: 500, origin: 'bottom', distance: '40px' });
    sr.reveal('.kindle-banner', { delay: 600, origin: 'bottom', distance: '40px' });

    // Animação do Rodapé
    sr.reveal('footer', { delay: 200, origin: 'bottom', distance: '40px' });
});

