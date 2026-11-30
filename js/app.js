let tituloPrincipal = document.getElementById("titulo");
let boton1 = document.getElementById("boton1");
boton1.addEventListener("click", cambiarTitulo);

function cambiarTitulo() {
    let input1 = document.getElementById("input1");
    tituloPrincipal.innerHTML = input1.value;

    alert("Titulo cambiado correctamente");
}