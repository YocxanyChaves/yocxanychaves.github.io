// Idioma de la página (español / inglés).
// El español vive en index.html; aquí solo están las traducciones al inglés.
//   data-i18n="clave"                 cambia el contenido del elemento
//   data-i18n-attr="atributo:clave"   cambia atributos (varios separados por coma)
// Para textos que pone JavaScript: idioma.elegir({ es: '...', en: '...' })

window.idioma = (() => {
    const INGLES = {
        'carga.texto': 'Loading',

        'menu.inicio': 'Home',
        'menu.presentacion': 'Meet me',
        'menu.tecnologias': 'Technologies',
        'menu.sobreMi': 'About me',
        'menu.contacto': 'Contact',

        'ajustes.titulo': 'Settings',
        'ajustes.tema': 'Theme',
        'ajustes.oscuro': 'Dark',
        'ajustes.claro': 'Light',
        'ajustes.idioma': 'Language',

        'galeria.titulo': 'My projects',
        'galeria.intro': 'Websites, systems and games I have designed and built. Pick one and go explore it.',
        'galeria.marketing': 'Marketing websites',
        'galeria.marketingNota': 'Pages that introduce a business and turn visits into customers.',
        'galeria.sistemas': 'Microsystems',
        'galeria.sistemasNota': 'Custom tools that solve one specific task.',
        'galeria.juegos': 'Games',
        'galeria.juegosNota': 'Projects to have fun and learn something along the way.',
        'galeria.ver': 'View project',
        'galeria.conoceme': 'Meet who made them',

        'proyecto.crystal-view.titulo': 'Crystal View',
        'proyecto.crystal-view.texto': 'Website for a property management company in San Ramón: you enter through an animated window, see the services and go straight to requesting a quote.',
        'proyecto.teacher-pri.titulo': 'Teacher Pri',
        'proyecto.teacher-pri.texto': 'Website for a kindergarten and neurodevelopment center: it explains the age groups and admissions, and makes it easy for families to book a visit.',
        'proyecto.taller-gigante.titulo': 'Gigante Auto Repair Shop',
        'proyecto.taller-gigante.texto': 'System for a real repair shop: it checks cars in, tracks every repair and keeps payments under control. Each customer can follow their own car. The demo login is already filled in: just press Entrar.',
        'proyecto.meraki.titulo': 'Meraki Enrollment',
        'proyecto.meraki.texto': 'Online enrollment for a rhythmic gymnastics academy: families choose location, program and schedule, and the academy receives everything organized.',
        'proyecto.citas-medicas.titulo': 'Medical appointments',
        'proyecto.citas-medicas.texto': 'Online booking with an availability calendar, automatic email confirmation and an admin portal.',
        'proyecto.conociendo-costa-rica.titulo': 'Getting to know Costa Rica',
        'proyecto.conociendo-costa-rica.texto': 'Interactive map of the 83 cantons where you color the places you have visited and find out which ones are left.',

        'correo.copiar': 'Copy email!',
        'correo.copiado': 'Copied!',

        'tec.titulo': 'Technologies',
        'tec.lenguajes': 'Languages and frameworks',
        'tec.plataformas': 'Platforms and tools',
        'tec.htmlcss': 'HTML & CSS',

        'sobre.titulo': 'About me',
        'sobre.p1': 'I\'m Yocxany Chaves González, a <span class="highlight-text">full stack</span> developer. I completed the Business Informatics program at the University of Costa Rica, and I build complete solutions: from the database to the screen people use.',
        'sobre.p2': 'I design databases in SQL Server and Supabase, and build APIs with <span class="highlight-text">C# and .NET</span> and interfaces with <span class="highlight-text">React and JavaScript</span>. I also create marketing websites and manage platforms such as <span class="highlight-text">Moodle, WordPress and GoHighLevel</span>.',
        'sobre.p3': 'I like to understand the problem first and write code second. I learn fast, adapt to new technologies and take care of the details so every project is easy to use.',
        'sobre.boton': 'Get in touch',
        'sobre.foto': 'See my social links',

        'contacto.titulo': 'Contact me',
        'contacto.subtitulo': 'Do you have an idea, a project or a proposal? Write to me and I will reply soon.',
        'contacto.nombre': 'Full Name',
        'contacto.correo': 'Email',
        'contacto.mensaje': 'Your Message',
        'contacto.nombreEj': 'What is your name?',
        'contacto.correoEj': 'youremail@example.com',
        'contacto.mensajeEj': 'Tell me how I can help you...',
        'contacto.enviar': 'Send Message'
    };

    const CV = {
        es: 'assets/cvs%20ES%20EN/CV_Yocxany_Chaves_ES.pdf',
        en: 'assets/cvs%20ES%20EN/CV_Yocxany_Chaves_EN.pdf'
    };

    // Guarda el español tal como viene en el HTML, para poder volver a él
    const textos = [...document.querySelectorAll('[data-i18n]')].map(el => ({
        clave: el.dataset.i18n,
        espanol: el.innerHTML,
        poner: valor => { el.innerHTML = valor; }
    }));
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
        el.dataset.i18nAttr.split(',').forEach(par => {
            const [atributo, clave] = par.split(':');
            textos.push({
                clave,
                espanol: el.getAttribute(atributo),
                poner: valor => el.setAttribute(atributo, valor)
            });
        });
    });

    let actual = 'es';

    function cambiar(nuevo) {
        actual = nuevo === 'en' ? 'en' : 'es';
        textos.forEach(t => t.poner(actual === 'en' ? INGLES[t.clave] ?? t.espanol : t.espanol));
        document.documentElement.lang = actual;
        document.getElementById('enlace-cv').href = CV[actual];
        try { localStorage.setItem('idioma', actual); } catch (e) { /* sin almacenamiento */ }
    }

    let guardado = null;
    try { guardado = localStorage.getItem('idioma'); } catch (e) { /* sin almacenamiento */ }
    if (guardado === 'en') cambiar('en');

    return { cambiar, actual: () => actual, elegir: opciones => opciones[actual] };
})();
