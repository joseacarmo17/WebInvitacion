// TODO [Antes del envío] Confirmar la hora de la ceremonia y fijar el desfase de Sevilla en mayo (+02:00).
const weddingDate = new Date("2027-05-15T12:00:00").getTime();

// TODO [Mejora] Pintar el contador al cargar y detenerlo en cero para evitar valores negativos.
setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  document.getElementById("days").innerHTML =
    Math.floor(distance / (1000 * 60 * 60 * 24));

  document.getElementById("hours").innerHTML =
    Math.floor((distance / (1000 * 60 * 60)) % 24);

  document.getElementById("minutes").innerHTML =
    Math.floor((distance / (1000 * 60)) % 60);

  // TODO [Antes del envío] Eliminar esta actualización o añadir #seconds al HTML para evitar un error cada segundo.
  document.getElementById("seconds").innerHTML =
    Math.floor((distance / 1000) % 60);
}, 1000);
