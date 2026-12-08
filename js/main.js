// =========================================================
// TECHAGORA · Interacciones del sitio
// Este archivo lo usan la página principal y las páginas de proyecto.
// Por eso cada parte revisa primero si el elemento existe.
// =========================================================

// 1. Menú para celular: abrir y cerrar
const menuBoton = document.getElementById("menuBoton");
const menu = document.getElementById("menu");

if (menuBoton && menu) {
  menuBoton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    menuBoton.setAttribute("aria-expanded", abierto);
    menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  // Cerrar el menú al elegir una sección
  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      menuBoton.setAttribute("aria-expanded", false);
    });
  });
}

// 2. Sombra en el encabezado al bajar
const encabezado = document.getElementById("encabezado");
if (encabezado) {
  window.addEventListener("scroll", () => {
    encabezado.classList.toggle("encabezado--sombra", window.scrollY > 10);
  });
}

// 3. Animación: los elementos aparecen al llegar a ellos
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".aparecer").forEach((el) => observador.observe(el));

// 4. Marcar en el menú la sección que se está viendo (solo en la página principal)
const secciones = document.querySelectorAll("main section[id]");
const enlacesMenu = document.querySelectorAll('.menu a[href^="#"]:not(.boton)');

if (enlacesMenu.length) {
  const observadorSecciones = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlacesMenu.forEach((a) => {
          a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  secciones.forEach((s) => observadorSecciones.observe(s));
}

// 5. Enlaces que aún no están listos
document.querySelectorAll("[data-pendiente]").forEach((enlace) => {
  enlace.addEventListener("click", (e) => {
    if (enlace.getAttribute("href") === "#") {
      e.preventDefault();
      enlace.textContent = "¡Muy pronto!";
    }
  });
});

// 6. Formulario de contacto: envío sin salir de la página (FormSubmit)
const formulario = document.getElementById("formulario");

if (formulario) {
  const aviso = document.getElementById("aviso");
  const botonEnviar = document.getElementById("botonEnviar");

  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();
    botonEnviar.disabled = true;
    botonEnviar.textContent = "Enviando…";
    aviso.className = "formulario__aviso";
    aviso.textContent = "";

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(formulario),
      });

      if (!respuesta.ok) throw new Error("Respuesta no válida");

      formulario.reset();
      aviso.classList.add("formulario__aviso--ok");
      aviso.textContent = "¡Gracias por escribir! Te responderé muy pronto.";
    } catch (error) {
      aviso.classList.add("formulario__aviso--error");
      aviso.textContent = "No se pudo enviar. Escríbeme directamente a nataliarinconwordpress@gmail.com";
    } finally {
      botonEnviar.disabled = false;
      botonEnviar.textContent = "Enviar mensaje";
    }
  });
}

// 7. Visor de imágenes: al hacer clic en una imagen de la galería se abre en grande
const botonesGaleria = [...document.querySelectorAll("[data-visor]")];

if (botonesGaleria.length) {
  // Se crea el visor una sola vez
  const visor = document.createElement("div");
  visor.className = "visor";
  visor.setAttribute("role", "dialog");
  visor.setAttribute("aria-modal", "true");
  visor.setAttribute("aria-label", "Imagen ampliada");
  visor.innerHTML = `
    <button class="visor__cerrar" aria-label="Cerrar">×</button>
    <button class="visor__flecha visor__flecha--ant" aria-label="Imagen anterior">‹</button>
    <img src="" alt="">
    <p></p>
    <button class="visor__flecha visor__flecha--sig" aria-label="Imagen siguiente">›</button>`;
  document.body.appendChild(visor);

  const imagenVisor = visor.querySelector("img");
  const textoVisor = visor.querySelector("p");
  let actual = 0;

  const mostrar = (indice) => {
    actual = (indice + botonesGaleria.length) % botonesGaleria.length;
    const boton = botonesGaleria[actual];
    const img = boton.querySelector("img");
    const pie = boton.closest("figure")?.querySelector("figcaption");
    imagenVisor.src = img.src;
    imagenVisor.alt = img.alt;
    textoVisor.textContent = pie ? pie.textContent : img.alt;
  };

  const abrir = (indice) => {
    mostrar(indice);
    visor.classList.add("abierto");
    document.body.style.overflow = "hidden";
    visor.querySelector(".visor__cerrar").focus();
  };

  const cerrar = () => {
    visor.classList.remove("abierto");
    document.body.style.overflow = "";
    botonesGaleria[actual].focus();
  };

  botonesGaleria.forEach((boton, i) => boton.addEventListener("click", () => abrir(i)));
  visor.querySelector(".visor__cerrar").addEventListener("click", cerrar);
  visor.querySelector(".visor__flecha--ant").addEventListener("click", () => mostrar(actual - 1));
  visor.querySelector(".visor__flecha--sig").addEventListener("click", () => mostrar(actual + 1));
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrar(); });

  document.addEventListener("keydown", (e) => {
    if (!visor.classList.contains("abierto")) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
}

// 8. Año automático en el pie de página
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();
