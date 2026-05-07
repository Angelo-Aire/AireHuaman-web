const boton = document.getElementById('miBoton');
const tarjeta = document.getElementById('tarjeta');

tarjeta.innerHTML = `
    <p class="dato1">Nombres: Angelo Javier</p>
    <p class="dato3">Apellidos: Aire Huaman</p>
    <p class="dato4">Edad: 18 años</p>
    <p class="dato5">Ciudad: Huancayo</p>
    <p class="dato6">Hobby: Jugar</p>
`;

tarjeta.classList.add('tarjeta');
tarjeta.style.display = 'none';

boton.addEventListener('click', function() {
    tarjeta.style.display = 'block';
});

