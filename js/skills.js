document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    const infoBubble = document.getElementById('info-bubble');
    const bubbleTitle = document.getElementById('bubble-title');
    const bubbleDescription = document.getElementById('bubble-description');
    const bubbleCloseBtn = document.getElementById('bubble-close');

    const skillData = {
        'csharp': {
            title: 'C# (C Sharp)',
            es: 'Dominio en el desarrollo de aplicaciones robustas con C#, especialmente en entornos .NET para desarrollo de escritorio, web (ASP.NET Core) y servicios backend.',
            en: 'Development of robust applications with C#, especially in .NET environments for desktop, web (ASP.NET Core) and backend services.'
        },
        'cpp': {
            title: 'C++',
            es: 'Conocimientos sólidos en programación de sistemas, algoritmos de alto rendimiento y desarrollo de software de bajo nivel con C++.',
            en: 'Solid knowledge of systems programming, high-performance algorithms and low-level software development with C++.'
        },
        'dotnet': {
            title: '.NET Framework / .NET Core',
            es: 'Experiencia en el ecosistema .NET para construir aplicaciones escalables y eficientes, incluyendo APIs RESTful y soluciones empresariales.',
            en: 'Experience with the .NET ecosystem to build scalable and efficient applications, including RESTful APIs and business solutions.'
        },
        'htmlcss': {
            title: 'HTML & CSS',
            es: 'Habilidades en la creación de estructuras web semánticas con HTML y diseño responsivo y estético con CSS moderno, incluyendo Flexbox y Grid.',
            en: 'Semantic web structures with HTML and responsive, polished design with modern CSS, including Flexbox and Grid.'
        },
        'javascript': {
            title: 'JavaScript',
            es: 'Amplia experiencia en desarrollo frontend interactivo con JavaScript, manipulación del DOM, y frameworks/librerías (como Three.js en este portafolio).',
            en: 'Broad experience in interactive frontend development with JavaScript, DOM manipulation and frameworks/libraries (such as Three.js in this portfolio).'
        },
        'cisco': {
            title: 'Cisco',
            es: 'Amplios conocimientos en redes y seguridad de infraestructura, incluyendo configuración de dispositivos Cisco, implementación de protocolos de enrutamiento, listas de control de acceso y conceptos de VLANs, VPNs y QoS.',
            en: 'Broad knowledge of networking and infrastructure security, including Cisco device configuration, routing protocols, access control lists, and VLAN, VPN and QoS concepts.'
        },
        'bootstrap': {
            title: 'Bootstrap',
            es: 'Dominio en el diseño y desarrollo frontend responsivo utilizando Bootstrap. Habilidad para crear interfaces de usuario modernas, adaptables a cualquier dispositivo, y eficientes',
            en: 'Responsive frontend design and development with Bootstrap: modern, efficient interfaces that adapt to any device.'
        },
        'SQL': {
            title: 'SQL',
            es: 'Experiencia sólida en la gestión y consulta de bases de datos relacionales con SQL. Capacidad para diseñar esquemas de bases de datos, manipular datos (CRUD), optimizar consultas complejas, y trabajar con diversos sistemas de gestión de bases de datos (DBMS) para el almacenamiento y recuperación eficiente de información.',
            en: 'Solid experience managing and querying relational databases with SQL: schema design, data manipulation (CRUD), complex query optimization and work with different database management systems (DBMS).'
        },
        'react': {
            title: 'React',
            es: 'Interfaces web con React y Vite: componentes reutilizables, rutas y conexión con APIs. Lo uso en el sistema del Taller Mecánico Gigante.',
            en: 'Web interfaces with React and Vite: reusable components, routing and API integration. I use it in the Gigante repair shop system.'
        },
        'moodle': {
            title: 'Moodle',
            es: 'Administración de la plataforma de aprendizaje virtual: cursos, módulos y entornos virtuales, además de soporte a las personas que la usan.',
            en: 'Administration of the learning platform: courses, modules and virtual environments, plus support for the people who use it.'
        },
        'gohighlevel': {
            title: 'GoHighLevel',
            es: 'Conexión de sitios web con el CRM: los formularios de la página crean el contacto en GoHighLevel para darle seguimiento.',
            en: 'Connecting websites to the CRM: page forms create the contact in GoHighLevel so it can be followed up.'
        },
        'wordpress': {
            title: 'WordPress',
            es: 'Gestión y actualización de sitios web: contenido, imágenes, páginas y resolución de problemas.',
            en: 'Website management and updates: content, images, pages and troubleshooting.'
        },
        'supabase': {
            title: 'Supabase',
            es: 'Base de datos PostgreSQL, inicio de sesión y permisos por fila (RLS) para sistemas web sin servidor propio.',
            en: 'PostgreSQL database, authentication and row level security (RLS) for web systems without a dedicated server.'
        },
        'powerbi': {
            title: 'Microsoft Power BI',
            es: 'Reportes y procesamiento de datos para apoyar la toma de decisiones.',
            en: 'Reports and data processing to support decision-making.'
        },
    };

    skillItems.forEach(item => {
        item.addEventListener('click', () => {
            const lang = item.dataset.lang;
            const data = skillData[lang];

            if (data) {
                bubbleTitle.textContent = data.title;
                bubbleDescription.textContent = idioma.elegir(data);
                infoBubble.classList.add('show'); 
            }
        });
    });

    bubbleCloseBtn.addEventListener('click', () => {
        infoBubble.classList.remove('show'); 
    });

    document.addEventListener('click', (event) => {
        if (infoBubble.classList.contains('show') && !infoBubble.contains(event.target) && !event.target.closest('.skill-item')) {
            infoBubble.classList.remove('show');
        }
    });
});