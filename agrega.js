
const boton = document.getElementById("agregar");
const input = document.getElementById("texto");
const lista = document.getElementById("lista");
boton.addEventListener("click", function() {

    if (input.value.trim() !== "") {
        const nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = input.value;
        lista.appendChild(nuevoElemento);
        input.value = "";
    }
});
