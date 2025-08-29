// Validar formulario de contacto al hacer submit
function validarFormulario(event) {
  event.preventDefault(); // evita que se envíe de inmediato

  let nombre = document.getElementById("nombre");
  let email = document.getElementById("email");
  let mensaje = document.getElementById("mensaje");

  let errores = [];

  // Validar campos vacíos
  if (!nombre.value.trim()) {
    errores.push("El campo Nombre está vacío");
  }
  if (!email.value.trim()) {
    errores.push("El campo Email está vacío");
  }
  if (!mensaje.value.trim()) {
    errores.push("El campo Mensaje está vacío");
  }

  // Validar email con expresión regular (ejemplo del PDF)
  if (email.value && !/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email.value)) {
    errores.push("El correo electrónico no es válido");
  }

  // Mostrar resultados
  if (errores.length > 0) {
    alert("Por favor corrige los siguientes errores:\n- " + errores.join("\n- "));
  } else {
    alert("Formulario enviado correctamente ✅");
    // Aquí puedes enviar el formulario con form.submit()
  }
}

// Conectar la validación al formulario automáticamente
document.addEventListener("DOMContentLoaded", () => {
  let form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", validarFormulario);
  }
});