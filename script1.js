function login() {
  const email = document.getElementById("email").value;
  const clave = document.getElementById("clave").value;
  const mensaje = document.getElementById("mensaje") ;

  // Datos de prueba
  const emailCorrecto = "admin";
  const claveCorrecta = "12345";

  if (email === emailCorrecto && clave === claveCorrecta) {
    mensaje.style.color = "green";
    mensaje.textContent = "Bienvenido"
    window.location.href="principal.html"
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "Error";
  }
}