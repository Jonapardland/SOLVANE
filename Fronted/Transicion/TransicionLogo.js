class TransicionLogo {
  constructor({
    rutaLogo = "../Multimedia/LogoSolvane.jpg",
    duracionSalida = 1500,
    duracionEntrada = 500,
    selectorEnlaces = ".header a"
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
    if (sessionStorage.getItem("transicionActiva") === "true") {
      this.overlay.classList.add("activa");
      sessionStorage.removeItem("transicionActiva");

      setTimeout(() => {
        this.overlay.classList.remove("activa");
      }, this.duracionEntrada);
    }
  }

 
  configurarEnlaces() {
    document.querySelectorAll(this.selectorEnlaces).forEach(enlace => {
      enlace.addEventListener("click", (e) => {
        const destino = enlace.getAttribute("href");

        
        const paginaActual = window.location.pathname.split("/").pop() || "index.html";
        if (!destino || destino.startsWith("#") || destino === paginaActual) {
          return;
        }

        e.preventDefault();
        this.navegarA(destino);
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
