emailjs.init("CWSQWgnSo2hEyu8rG");

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const messageInput = document.getElementById('message').value;
    const formMessage = document.getElementById('formMessage');

    if (name && email && messageInput) {

        emailjs.sendForm(
            "service_pcpve5a",
            "template_qxp5bn1",
            form
        )
        .then(() => {

            formMessage.textContent =
            idioma.elegir({
                es: `¡Gracias, ${name}! Tu mensaje ha sido enviado.`,
                en: `Thank you, ${name}! Your message has been sent.`
            });

            formMessage.style.color = 'var(--exito)';

            form.reset();

        })
        .catch((error) => {

            formMessage.textContent =
            idioma.elegir({ es: 'Error al enviar el mensaje ❌', en: 'The message could not be sent ❌' });

            formMessage.style.color = 'var(--error)';

            console.log(error);

        });

    } else {

        formMessage.textContent =
        idioma.elegir({ es: 'Por favor, completa todos los campos.', en: 'Please fill in all the fields.' });

        formMessage.style.color = 'var(--error)';

    }

});