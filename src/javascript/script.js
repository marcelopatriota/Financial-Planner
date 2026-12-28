$(document).ready(function() {
    
    // 1. Controle do Menu Mobile (Botão Hambúrguer)
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x'); // Troca o ícone de hambúrguer para o "X"
    });

    // 2. Navegação Âncora (Smooth Scroll) para mesma página e entre páginas
$('nav a, #mobile_nav_list a').on('click', function (e) {
    const rawHref = $(this).attr('href');
    if (!rawHref || rawHref === '#') return;

    const url = new URL(rawHref, window.location.href);
    const samePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/+$/, '') === window.location.pathname.replace(/\/+$/, '');

    // Se for link para outra página (ex.: de golpes_digitais.html para index.html#home),
    // deixa o navegador navegar normalmente até a página e o hash
    if (!samePage) return;

    // Se estiver na mesma página e houver hash (#home, #menu, #planner, #insights, #biblioteca)
    if (url.hash) {
        const $target = $(url.hash);
        if (!$target.length) return;

        e.preventDefault();
        const headerOffset = $('header').outerHeight() || 90;
        const targetPosition = Math.max(0, $target.offset().top - headerOffset - 12);

        $('html, body').stop(true).animate({ scrollTop: targetPosition }, 650);

        if ($('#mobile_menu').hasClass('active')) {
            $('#mobile_menu').removeClass('active');
            $('#mobile_btn')
                .attr('aria-expanded', 'false')
                .find('i')
                .removeClass('fa-x')
                .addClass('fa-bars');
        }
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

