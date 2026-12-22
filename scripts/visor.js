// Para las páginas que muestran contenido en un iframe a la derecha (musicamoderna, arquitectura).
// Cuando un artículo pide cerrarse, se vacía el iframe y vuelve a verse la imagen de fondo,
// sin salir de la página. Usa postMessage para que también funcione abriendo los archivos en local.
window.addEventListener("message", e => {
    const visor = document.querySelector("iframe.visor-integrado");
    if (visor && e.source === visor.contentWindow && e.data === "cerrar-articulo") {
        visor.src = "about:blank";
    }
});
