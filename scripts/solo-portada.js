// Solo se puede entrar en esta página desde la página principal (pedrolruiperez.github.io).
// Se permite si: está dentro del recuadro de otra página de la web, se ha llegado
// desde una página de la web, o en esta pestaña ya se ha pasado por la página principal.
// Si no, lleva a la página principal.
(function () {
    try {
        if (window.top !== window) return;                         // dentro del recuadro (iframe)
        if (document.referrer.indexOf(location.origin + "/") === 0) return; // viene de la propia web
        if (sessionStorage.getItem("pr-portada") === "1") return;   // ya pasó por la principal
    } catch (e) { return; }
    location.replace("/");
})();
