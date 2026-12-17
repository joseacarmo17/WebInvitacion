// TODO [Antes del envío] Conectar el formulario a un servicio que guarde las respuestas con acceso privado.
// TODO [Antes del envío] Confirmar el envío solo tras guardar los datos y permitir reintentar sin perderlos si falla.
// TODO [Antes del envío] Probar una asistencia y una ausencia y comprobar los datos recibidos en ambos casos.
document.getElementById("rsvp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.getElementById("rsvp-status");
  status.textContent = "El envío todavía no está disponible. Tus datos no se han enviado.";
  status.hidden = false;
});
