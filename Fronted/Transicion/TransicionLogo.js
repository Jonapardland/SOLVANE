// Ruta del logo calculada desde este archivo, así funciona en cualquier carpeta
const LOGO_SOLVANE = new URL("../../Multimedia/LogoSolvane.jpg", document.currentScript.src).href;

class TransicionLogo {
  constructor({
    rutaLogo = LOGO_SOLVANE,
    duracionSalida = 1500,
    duracionEntrada = 500,
    selectorEnlaces = "a[href]"
  } = {}) {
    this.rutaLogo = rutaLogo;
    this.duracionSalida = duracionSalida;
    this.duracionEntrada = duracionEntrada;
    this.selectorEnlaces = selectorEnlaces;
    this.overlay = null;
  }

  iniciar() {
    this.crearOverlay();
    this.verificarEntrada();
    this.configurarEnlaces();
  }

  // Crea la pantalla blanca con el logo de SOLVANE centrado
  crearOverlay() {
    const contenedor = document.createElement("div");
    contenedor.id = "transicion-logo";
    contenedor.className = "transicion-overlay";
    contenedor.innerHTML = `
      <div class="logo-transicion-wrap">
        <img src="${this.rutaLogo}" alt="SOLVANE" class="logo-transicion-img">
      </div>
    `;
    document.body.appendChild(contenedor);
    this.overlay = contenedor;
  }

  
  verificarEntrada() {
    const [navegacion] = performance.getEntriesByType("navigation");
    const volvio = navegacion && navegacion.type === "back_forward";

    if (volvio || sessionStorage.getItem("transicionActiva") === "true") {
      this.mostrarEntrada();
    }

    // Botón atrás/adelante cuando el navegador restaura la página desde caché
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) this.mostrarEntrada();
    });
  }

  mostrarEntrada() {
    sessionStorage.removeItem("transicionActiva");
    this.overlay.classList.add("activa");

    setTimeout(() => {
      this.overlay.classList.remove("activa");
    }, this.duracionEntrada);
  }

  configurarEnlaces() {
    document.querySelectorAll(this.selectorEnlaces).forEach(enlace => {
      enlace.addEventListener("click", (e) => {
        const href = enlace.getAttribute("href");
        const destino = new URL(enlace.href);

        // No interceptar anclas, correos, sitios externos ni "abrir en pestaña nueva"
        if (!href || href.startsWith("#") || enlace.target === "_blank" ||
            destino.protocol !== location.protocol || destino.host !== location.host ||
            destino.pathname === location.pathname ||
            e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
          return;
        }

        e.preventDefault();
        this.navegarA(destino.href);
      });
    });
  }

  navegarA(urlDestino) {
    sessionStorage.setItem("transicionActiva", "true");
    this.overlay.classList.add("activa");

    setTimeout(() => {
      window.location.href = urlDestino;
    }, this.duracionSalida);
  }
}
