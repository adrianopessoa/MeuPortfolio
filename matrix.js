/*
 * Efeito Matrix nas laterais da página.
 * Baseado em https://github.com/Bladedragonx/Matrixeffect
 * Adaptado para: duas telas (esquerda e direita)
 */

const canvases = document.querySelectorAll('.matrix');

const criarAnimacaoMatrix = (canvas) => {
    const ctx = canvas.getContext('2d');
    let intervalId = null;

    const iniciar = () => {
        if (intervalId !== null) {
            clearInterval(intervalId);
        }

        const w = canvas.clientWidth;
        const h = canvas.clientHeight;

        if (w === 0 || h === 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        canvas.width = w;
        canvas.height = h;

        const cols = Math.floor(w / 20) + 1;
        const ypos = Array(cols).fill(0);

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);

        intervalId = setInterval(() => {
            ctx.fillStyle = '#0001';
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = '#0f0';
            ctx.font = '15pt monospace';

            ypos.forEach((y, ind) => {
                const text = String.fromCharCode(Math.random() * 128);
                const x = ind * 20;
                ctx.fillText(text, x, y);

                if (y > 100 + Math.random() * 10000) {
                    ypos[ind] = 0;
                } else {
                    ypos[ind] = y + 20;
                }
            });
        }, 80);
    };

    iniciar();
    return iniciar;
};

const instancias = Array.from(canvases).map(criarAnimacaoMatrix);

window.addEventListener('resize', () => {
    instancias.forEach((reiniciar) => reiniciar());
});
