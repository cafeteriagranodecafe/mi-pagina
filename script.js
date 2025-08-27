document.getElementById("formContacto").addEventListener("submit", function(e) {
  e.preventDefault();

  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();
  let respuesta = document.getElementById("respuesta");

  if(nombre === "" || email === "" || mensaje === "") {
    respuesta.style.color = "red";
    respuesta.textContent = "⚠️ Todos los campos son obligatorios.";
  } else {
    respuesta.style.color = "green";
    respuesta.textContent = "✅ ¡Gracias por tu mensaje, " + nombre + "! Te contactaremos pronto.";
    document.getElementById("formContacto").reset();
  }
});
