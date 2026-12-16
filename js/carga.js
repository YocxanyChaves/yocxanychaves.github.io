// Pantalla de carga: se quita apenas la página está lista.
// Dura como mínimo MINIMO (para que no sea un parpadeo) y como máximo MAXIMO
// (si el internet está lento, mejor dejar ver la página que hacer esperar).

(() => {
    const MINIMO = 1100, MAXIMO = 3500;    // ms desde que se abrió la página
    const pantalla = document.getElementById('carga');
    let lista = false;

    function quitar() {
        if (lista) return;
        lista = true;
        pantalla.classList.add('lista');
        setTimeout(() => pantalla.remove(), 700);    // lo que dura el desvanecido
    }

    const falta = ms => Math.max(0, ms - performance.now());

    window.addEventListener('load', () => setTimeout(quitar, falta(MINIMO)));
    setTimeout(quitar, falta(MAXIMO));
})();
