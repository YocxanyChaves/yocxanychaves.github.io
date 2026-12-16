// Tuerquita del menú: tema claro/oscuro e idioma. Lo escogido se recuerda.
// Al cambiar el tema avisa con "temacambio" para que se repinten las manchas
// y el correo 3D, que no usan CSS.

(() => {
    const caja = document.querySelector('.ajustes');
    const boton = caja.querySelector('.ajustes-boton');
    const panel = caja.querySelector('.ajustes-panel');
    const raiz = document.documentElement;
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

    const temaActual = () => (raiz.dataset.tema === 'claro' ? 'claro' : 'oscuro');

    function marcar() {
        caja.querySelectorAll('[data-poner-tema]').forEach(b =>
            b.setAttribute('aria-pressed', b.dataset.ponerTema === temaActual()));
        caja.querySelectorAll('[data-poner-idioma]').forEach(b =>
            b.setAttribute('aria-pressed', b.dataset.ponerIdioma === window.idioma.actual()));
    }

    // Todo cambia con un fundido suave (donde el navegador lo permite)
    function conFundido(cambio) {
        const hacer = () => { cambio(); marcar(); };
        if (document.startViewTransition && !sinMovimiento.matches) document.startViewTransition(hacer);
        else hacer();
    }

    function ponerTema(tema) {
        if (tema === temaActual()) return;
        conFundido(() => {
            if (tema === 'claro') raiz.dataset.tema = 'claro';
            else delete raiz.dataset.tema;
            try { localStorage.setItem('tema', tema); } catch (e) { /* sin almacenamiento */ }
            document.dispatchEvent(new CustomEvent('temacambio'));
        });
    }

    function abrir(si) {
        panel.hidden = !si;
        boton.setAttribute('aria-expanded', si);
    }

    boton.addEventListener('click', () => abrir(panel.hidden));

    panel.addEventListener('click', evento => {
        const opcion = evento.target.closest('button');
        if (!opcion) return;
        if (opcion.dataset.ponerTema) ponerTema(opcion.dataset.ponerTema);
        if (opcion.dataset.ponerIdioma && opcion.dataset.ponerIdioma !== window.idioma.actual()) {
            conFundido(() => window.idioma.cambiar(opcion.dataset.ponerIdioma));
        }
    });

    document.addEventListener('click', evento => {
        if (!panel.hidden && !caja.contains(evento.target)) abrir(false);
    });
    document.addEventListener('keydown', evento => {
        if (evento.key !== 'Escape' || panel.hidden) return;
        abrir(false);
        boton.focus();
    });

    marcar();
})();
