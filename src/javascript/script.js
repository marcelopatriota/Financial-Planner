$(document).ready(function() {
    
    // 1. Controle do Menu Mobile (Botão Hambúrguer)
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x'); // Troca o ícone de hambúrguer para o "X"
    });

    // 2. Navegação Âncora (Smooth Scroll) ao clicar nos links do menu
    $('nav a, #mobile_nav_list a').on('click', function (e) {
    const targetId = $(this).attr('href');
    if (!targetId || targetId === '#' || !targetId.startsWith('#')) {
        return; // Permite navegação normal para outras páginas (ex.: golpes_digitais.html)
    }
    const $target = $(targetId);
    if (!$target.length) return;

    e.preventDefault();
    const headerOffset = $('header').outerHeight() || 90;
    const targetPosition = Math.max(0, $target.offset().top - headerOffset - 12);

    $('html, body').stop(true).animate({ scrollTop: targetPosition }, 650);

    if ($('#mobile_menu').hasClass('active')) {
        $('#mobile_menu').removeClass('active');
        $('#mobile_btn').attr('aria-expanded', 'false').find('i').removeClass('fa-x').addClass('fa-bars');
    }
});

    // 3. Sombra no Header e Marcação do Menu Ativo ao Rolar a Página
    // Scrollspy calibrado para #planner, #insights e #biblioteca (com fallback de rolagem)
const navItems = $('#nav_list .nav-item');
const sectionMap = [
    { id: 'home', index: 0 },
    { id: 'menu', index: 1 },
    { id: 'planner', index: 2 },
    { id: 'insights', index: 3 },
    { id: 'biblioteca', index: 4 }
];

function setActiveNav(index) {
    if (index < 0 || index >= navItems.length) return;
    navItems.removeClass('active');
    $(navItems[index]).addClass('active');
}

function syncScrollSpyFallback() {
    const headerOffset = ($('header').outerHeight() || 90) + 40;
    const scrollPos = $(window).scrollTop() + headerOffset;
    const docHeight = $(document).height();
    const winHeight = $(window).height();

    // Garante "Biblioteca" ativa ao encostar no fim da página
    if (window.scrollY + winHeight >= docHeight - 40) {
        setActiveNav(4);
        return;
    }

    let currentIndex = 0;
    sectionMap.forEach(({ id, index }) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
            currentIndex = index;
        }
    });
    setActiveNav(currentIndex);
}

if ('IntersectionObserver' in window) {
    const trackedIds = ['planner', 'insights', 'biblioteca'];
    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

            if (visible.length > 0) {
                const found = sectionMap.find((s) => s.id === visible[0].target.id);
                if (found) setActiveNav(found.index);
            } else {
                syncScrollSpyFallback();
            }
        },
        {
            rootMargin: '-120px 0px -55% 0px',
            threshold: 0.05
        }
    );

    trackedIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });

    $(window).on('scroll.scrollspy', syncScrollSpyFallback);
    syncScrollSpyFallback();
} else {
    $(window).on('scroll.scrollspy', syncScrollSpyFallback);
    syncScrollSpyFallback();
}
        // Corrige a sombra do header ao rolar
        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)'); 
        }

        // Identifica qual seção está visível na tela para pintar o link do menu de dourado
        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false; // Interrompe o laço assim que encontrar a seção
            }
        });

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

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
