// Añade un botón "Cerrar" a los artículos cuando se abren dentro del iframe de la página padre.
// Si el artículo se abre solo en una pestaña, no hace nada.
(function () {
    if (window.parent === window) return;

    function cerrar() {
        window.parent.postMessage("cerrar-articulo", "*");
    }

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "cerrar-articulo";
    boton.textContent = "✕ Cerrar";
    boton.setAttribute("aria-label", "Cerrar artículo");
    // Estilo dentro del propio script (con colores de respaldo): no depende de ningún CSS
    boton.style.cssText =
        "position:fixed;top:10px;right:25px;z-index:10;padding:6px 12px;" +
        "border:1px solid #fafafa;border-radius:6px;cursor:pointer;" +
        "font:14px Kabel,Dubai,Arial,sans-serif;" +
        "background:var(--fondo-cab);color:var(--fondo-blanco);";
    boton.addEventListener("click", cerrar);
    document.body.appendChild(boton);

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") cerrar();
    });
})();
