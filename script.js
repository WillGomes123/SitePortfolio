document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('matrix-animation');
    const ctx = canvas.getContext('2d');

    let width, height;
    let columns;
    let yPositions;
    const fontSize = 16;
    const chars = "01";

    function init() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

        columns = Math.floor(width / fontSize);
        yPositions = Array(columns).fill(0);
    }

    function draw() {
        // ================================================ //
        // RASTRO MAIS SUAVE (OPACIDADE AUMENTADA)          //
        // ================================================ //
        ctx.fillStyle = 'rgba(5, 10, 20, 0.1)'; // Estava 0.05, agora apaga mais rápido
        ctx.fillRect(0, 0, width, height);
        
        // ================================================ //
        // COR DA CHUVA ALTERADA PARA BRANCO                //
        // ================================================ //
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; // Cor branca, semi-transparente
        ctx.font = `${fontSize}px "Roboto Mono", monospace`;

        yPositions.forEach((y, index) => {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            const x = index * fontSize;
            ctx.fillText(text, x, y);

            if (y > 100 + Math.random() * 10000) {
                yPositions[index] = 0;
            } else {
                yPositions[index] = y + fontSize;
            }
        });
    }
    
    function animate() {
        draw();
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', init);
    init();
    
    setInterval(draw, 60); // Intervalo um pouco maior para deixar mais suave
});