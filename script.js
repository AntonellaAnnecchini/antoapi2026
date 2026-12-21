const contenedor = document.querySelector("#contenedor");

let boton1 = document.querySelector("#boton1");

boton1.onclick = function() {

boton1.disabled = true;

fetch("verduleria.json")
    .then(response => response.json())
    .then(frutas => {

        frutas.forEach(fruta => {

            contenedor.innerHTML += `
                <div class="tarjeta">
                
                    <h3>${fruta.emoji} ${fruta.nombre}</h3 

                    <p>Nombre científico: ${fruta.nombre_cientifico}</p>

                    <p>Origen: ${fruta.origen}</p>

                    <p>Temporada: ${fruta.temporada}</p>

                    <p>${fruta.descripcion}</p>

                </div>
            `;

        });

    });
};