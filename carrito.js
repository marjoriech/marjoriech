const pantalla1 = document.getElementById("pantalla1");
const pantalla2 = document.getElementById("pantalla2");
const pantalla3 = document.getElementById("pantalla3");
const abrir = document.getElementById("abrir");

abrir.addEventListener("click", () => {
  pantalla1.classList.add("oculto");
  pantalla2.classList.remove("oculto");

  // Después de 5 segundos pasa a la pantalla 3
  setTimeout(() => {
    pantalla2.classList.add("oculto");
    pantalla3.classList.remove("oculto");
  }, 5000);
});
