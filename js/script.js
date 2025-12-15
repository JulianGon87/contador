const botonContador = document.getElementById('contador');

let contador = 0;

botonContador.addEventListener('click', function () {
    contador++;
    botonContador.textContent = contador;
});
