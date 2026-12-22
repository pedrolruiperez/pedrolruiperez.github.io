// Discografías: panel de canciones, visor de PDF y ventana de letras.
// Necesita que la página defina antes: discografia, pdfAlbumes y letras.

function escaparHTML(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function mostrarAlbum(album) {
    const canciones = discografia[album];
    if (!canciones) return;

    const enlaces = letras[album] || {};

    // data-album en vez de onclick inline: así funcionan nombres con apóstrofo (Fisherman's Blues)
    let html = `<h2><a href="#" class="pdf-album" data-album="${escaparHTML(album)}">${escaparHTML(album)}</a></h2>`;
    html += "<ul>";
    canciones.forEach(cancion => {
        const titulo = escaparHTML(cancion);
        const url = enlaces[cancion];
        if (url) {
            html += `<li><a href="${escaparHTML(url)}" class="letra" target="_blank" rel="noopener noreferrer">${titulo}</a></li>`;
        } else {
            html += `<li>${titulo}</li>`;
        }
    });
    html += "</ul>";

    const panel = document.getElementById("panel-canciones");
    panel.innerHTML = html;
    panel.scrollTop = 0;

    // En pantallas estrechas el panel queda debajo de las portadas: se baja hasta él
    if (window.matchMedia("(max-width: 700px)").matches) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

const modalPDF = document.getElementById("modalPDF");
const visorPDF = document.getElementById("visorPDF");
let focoPrevio = null;

function abrirPDF(pdf) {
    if (!pdf) return;
    focoPrevio = document.activeElement;
    // #toolbar=0 oculta la barra de herramientas del visor (Chrome/Edge); navpanes=0 oculta el panel lateral
    visorPDF.src = pdf + "#toolbar=0&navpanes=0&view=FitH";
    modalPDF.style.display = "block";
    const cerrar = modalPDF.querySelector("[data-cerrar]");
    if (cerrar) cerrar.focus();
}

function cerrarPDF() {
    modalPDF.style.display = "none";
    visorPDF.src = "about:blank";
    if (focoPrevio && focoPrevio.focus) focoPrevio.focus();
    focoPrevio = null;
}

function pdfAbierto() {
    return modalPDF.style.display === "block";
}

// Las letras se abren en una ventana flotante (reutilizada) en vez de una pestaña nueva
function abrirLetra(url) {
    const ancho = Math.min(1050, screen.availWidth - 40);
    const alto = Math.min(820, screen.availHeight - 60);
    const izq = Math.round((screen.availWidth - ancho) / 2);
    const arr = Math.round((screen.availHeight - alto) / 2);
    const ventana = window.open(
        url,
        "ventana-letra",
        `popup=yes,width=${ancho},height=${alto},left=${izq},top=${arr},resizable=yes,scrollbars=yes`
    );
    if (ventana) ventana.focus();
    return ventana;
}

// Un solo manejador de clics para toda la página
document.addEventListener("click", e => {
    // Portada de álbum -> canciones
    const portada = e.target.closest("img.portada");
    if (portada) {
        mostrarAlbum(portada.dataset.album);
        return;
    }

    // Título del álbum -> su PDF
    const albumPdf = e.target.closest("a.pdf-album");
    if (albumPdf) {
        e.preventDefault();
        abrirPDF(pdfAlbumes[albumPdf.dataset.album]);
        return;
    }

    // Botón de cerrar o clic en el fondo oscuro
    if (e.target.closest("[data-cerrar]") || e.target === modalPDF) {
        cerrarPDF();
        return;
    }

    // Letra de canción -> ventana flotante
    const enlace = e.target.closest("a.letra");
    if (!enlace) return;
    // Ctrl/Cmd/Shift/clic central: comportamiento normal del navegador (pestaña nueva)
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    // Si el navegador bloquea la ventana, se deja que el enlace abra pestaña nueva
    if (abrirLetra(enlace.href)) e.preventDefault();
});

document.addEventListener("keydown", e => {
    // Escape cierra el visor de PDF
    if (e.key === "Escape" && pdfAbierto()) {
        cerrarPDF();
        return;
    }
    // Las portadas se pueden activar con el teclado (Intro o Espacio)
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("img.portada")) {
        e.preventDefault();
        mostrarAlbum(e.target.dataset.album);
    }
});
