// Barra superior con fondo al hacer scroll
const barra = document.querySelector(".barra");
const actualizarBarra = () => barra.classList.toggle("con-fondo", window.scrollY > 20);
actualizarBarra();
window.addEventListener("scroll", actualizarBarra, { passive: true });

// Aparición suave de las secciones
const elementos = document.querySelectorAll(".revelar");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observador.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  elementos.forEach((el) => observador.observe(el));
} else {
  elementos.forEach((el) => el.classList.add("visible"));
}
