/*
 * Efeito Matrix nas laterais da página.
 * Baseado em https://github.com/Bladedragonx/Matrixeffect
 * Adaptado para: duas telas (esquerda e direita), cores do portfólio,
 * letras japonesas e números, e respeito a "reduzir movimento".
 */
(() => {
    const canvases = document.querySelectorAll('.matrix');
    if (!canvases.length) return;

    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    const estilos = getComputedStyle(document.documentElement);
    const corFundo = estilos.getPropertyValue('--cor-primaria').trim() || '#121212';
    const corLetra = estilos.getPropertyValue('--cor-texto3').trim() || '#03A062';

    const caracteres = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
    const tamanhoFonte = 16;
    const intervalo = 70; // milissegundos entre quadros

    const efeitos = [...canvases].map((canvas) => {
        const ctx = canvas.getContext('2d');
        const efeito = { canvas, ctx, colunas: 0, gotas: [], largura: 0, altura: 0 };

        efeito.ajustar = () => {
            const dpr = window.devicePixelRatio || 1;
            efeito.largura = canvas.clientWidth;
            efeito.altura = canvas.clientHeight;
            canvas.width = efeito.largura * dpr;
            canvas.height = efeito.altura * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.fillStyle = corFundo;
            ctx.fillRect(0, 0, efeito.largura, efeito.altura);

            efeito.colunas = Math.floor(efeito.largura / tamanhoFonte);
            // cada gota começa em uma altura aleatória acima da tela
            efeito.gotas = Array.from({ length: efeito.colunas }, () => -Math.random() * 50);
        };

        efeito.desenhar = () => {
            if (!efeito.largura) return;
            ctx.fillStyle = 'rgba(18, 18, 18, 0.08)';
            ctx.fillRect(0, 0, efeito.largura, efeito.altura);

            ctx.fillStyle = corLetra;
            ctx.font = `${tamanhoFonte}px "Fira Code", monospace`;

            efeito.gotas.forEach((linha, coluna) => {
                const letra = caracteres[Math.floor(Math.random() * caracteres.length)];
                ctx.fillText(letra, coluna * tamanhoFonte, linha * tamanhoFonte);

                if (linha * tamanhoFonte > efeito.altura && Math.random() > 0.975) {
                    efeito.gotas[coluna] = 0;
                } else {
                    efeito.gotas[coluna] = linha + 1;
                }
            });
        };

        return efeito;
    });

    let ultimo = 0;
    let animacao = null;

    const quadro = (agora) => {
        if (agora - ultimo >= intervalo) {
            ultimo = agora;
            efeitos.forEach((e) => e.desenhar());
        }
        animacao = requestAnimationFrame(quadro);
    };

    const iniciar = () => {
        efeitos.forEach((e) => e.ajustar());
        if (reduzirMovimento.matches) {
            // sem animação: mostra apenas um quadro estático
            for (let i = 0; i < 40; i++) efeitos.forEach((e) => e.desenhar());
            return;
        }
        if (!animacao) animacao = requestAnimationFrame(quadro);
    };

    window.addEventListener('resize', () => efeitos.forEach((e) => e.ajustar()));
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && animacao) {
            cancelAnimationFrame(animacao);
            animacao = null;
        } else if (!document.hidden && !reduzirMovimento.matches && !animacao) {
            animacao = requestAnimationFrame(quadro);
        }
    });

    // espera a fonte Fira Code carregar para desenhar com ela
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(iniciar);
})();