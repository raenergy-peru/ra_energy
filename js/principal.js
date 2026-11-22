import { inicializarCatalogo, renderizarOfertas } from "./renderizado.js";
import { inicializarCarrito } from "./carrito.js";
import { inicializarMarcas } from "./marcas.js";
import { NUMERO_WHATSAPP, NOMBRE_NEGOCIO, MENSAJE_BOTON_FLOTANTE } from "./config.js";

//=======================================
//===Menú hamburguesa===
//=======================================
function inicializarMenu() {
    const iconMenu = document.querySelector('#btn-menu');

    // Agregamos o quitamos la clase del body al hacer click en el botón menú
    iconMenu.addEventListener('click', () => {
        document.body.classList.toggle('abrir-menu');
    });

    // Al hacer scroll se cierra el menú y se agrega sombra al header
    window.addEventListener('scroll', () => {
        document.body.classList.remove('abrir-menu');

        if (window.scrollY > 30) {
            document.body.classList.add('sombra');
        } else {
            document.body.classList.remove('sombra');
        }
    });
}

//=======================================
//===Botón flotante de WhatsApp===
//=======================================
function inicializarBotonFlotante() {
    const boton = document.querySelector('#whatsapp-flotante');
    if (!boton) return;
    boton.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_BOTON_FLOTANTE)}`;
}

//=======================================
//===Carrusel Swiper (ofertas de la semana)===
//=======================================
function inicializarSwiper() {

    // Primero dibujamos las tarjetas de ofertas desde datos.js
    renderizarOfertas();

    // Si la librería Swiper no cargó (sin internet), las ofertas se ven en grilla
    if (typeof Swiper === "undefined") {
        console.warn("Swiper no está disponible: las ofertas se muestran sin carrusel.");
        document.querySelector('.galeria')?.classList.add('sin-swiper');
        return;
    }

    new Swiper('.galeria', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            900: { slidesPerView: 3, spaceBetween: 30 },
            1200: { slidesPerView: 4, spaceBetween: 30 },
        },
    });
}

//=======================================
//===Formulario de contacto===
//=======================================
function inicializarFormularioWa() {
    const formulario = document.querySelector('#formWhatsApp');
    if (!formulario) return;

    const inputNombre = document.querySelector('#nombre');
    const inputTelefono = document.querySelector('#telefono');
    const inputEmail = document.querySelector('#email');
    const selectInteres = document.querySelector('#interes');
    const inputMensaje = document.querySelector('#mensaje');

    formulario.addEventListener('submit', evento => {
        evento.preventDefault();

        const nombre = inputNombre.value.trim();
        const telefono = inputTelefono.value.trim();
        const email = inputEmail.value.trim();
        const interes = selectInteres.value;
        const mensaje = inputMensaje.value.trim();

        if (nombre === "" || telefono === "" || email === "" || mensaje === "") {
            alert("Por favor, complete los campos");
            return;
        }

        const textoMensaje =
            `*Consulta desde la web - ${NOMBRE_NEGOCIO}*\n\n` +
            `*Nombre:* ${nombre}\n` +
            `*Teléfono:* ${telefono}\n` +
            `*Email:* ${email}\n` +
            `*Me interesa:* ${interes}\n\n` +
            `*Consulta:*\n${mensaje}`;

        window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(textoMensaje)}`, "_blank");
        formulario.reset();
    });
}

//=======================================
//===Inicio de la aplicación===
//=======================================
function iniciarAplicacion() {
    inicializarMenu();
    inicializarBotonFlotante();
    inicializarSwiper();
    inicializarCatalogo();
    inicializarMarcas();
    inicializarCarrito();
    inicializarFormularioWa();
}
iniciarAplicacion();
