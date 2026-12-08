# Sitio TECHAGORA

Sitio hecho con HTML, CSS y JavaScript.

## Archivos
- `index.html`: página principal con las seis secciones.
- `proyectos/somaf.html`: página completa del proyecto SOMAF (galería, tecnologías y pruebas).
- `proyectos/patas-firmes.html`: página de Patas Firmes (ya enlaza al sitio en Netlify; faltan las capturas).
- `proyectos/cafe-malva.html`: página de Café Malva (en construcción; faltan textos finales, capturas y enlace).
- `proyectos/techagora.html`: página sobre cómo se hizo este mismo sitio.
- `css/estilos.css`: colores, fuentes y diseño de todas las páginas (incluye versión para celular).
- `js/main.js`: menú del celular, animaciones, formulario y visor de imágenes.
- `img/`: logos, favicon y capturas de los proyectos (`img/proyectos/...`).

## Cómo verlo
Abre la carpeta en VS Code y usa la extensión **Live Server**
(clic derecho en `index.html` → Open with Live Server).

## Pendientes (busca la palabra CAMBIAR)
Patas Firmes (`index.html` y `proyectos/patas-firmes.html`):
1. Guarda las capturas en `img/proyectos/patas-firmes/` y reemplaza cada recuadro gris (`div.marcador`).
2. Pon el enlace de "Ver video del recorrido".

Café Malva (`index.html` y `proyectos/cafe-malva.html`):
1. Ajusta la frase, la descripción y las tarjetas de "Lo que incluye" a lo que tiene tu sitio.
2. Guarda las capturas en `img/proyectos/cafe-malva/` y reemplaza los recuadros grises.
3. Cuando lo publiques en GitHub Pages, pon el enlace en "Visitar el sitio" y cambia "En construcción".

## Agregar un proyecto nuevo
1. Copia `proyectos/patas-firmes.html` con otro nombre y cambia los textos.
2. Crea su carpeta de imágenes en `img/proyectos/`.
3. En `index.html`, copia una tarjeta `<a class="proyecto">` del portafolio y apúntala a la nueva página.

## Formulario
Usa FormSubmit (formsubmit.co). La primera vez que alguien envíe el formulario,
llegará un correo a nataliarinconwordpress@gmail.com pidiendo activarlo: hay que
darle clic a "Activate". Desde ahí los mensajes llegan directo al correo.
