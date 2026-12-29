const fondo = document.querySelector(".main-background__image");
const contenedorFondo = document.querySelector(".main-background__navigation");

function actualizarFondo() {
  const retraso = 150;
  const distanciaAnimacion = window.innerHeight;

  const recorrido = Math.max(0, window.scrollY - retraso);
  const progreso = Math.min(recorrido / distanciaAnimacion, 1);

  const escala = 1 + progreso * 0.2;
  fondo.style.transform = `scale(${escala})`;

  const opacidad = progreso * 1;
  contenedorFondo.style.setProperty("--opacidad-blanco", opacidad);
}

window.addEventListener("scroll", actualizarFondo, { passive: true });
window.addEventListener("resize", actualizarFondo);

actualizarFondo();