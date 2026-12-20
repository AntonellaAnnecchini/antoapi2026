const contenedor = document.querySelector("#contenedor");

fetch("verduleria.json")
    .then(response => response.json())
    .then(frutas => {

        frutas.forEach(fruta => {

            contenedor.innerHTML += `
                <div class="tarjeta">

                    <h3>${fruta.emoji} ${fruta.nombre}</h3>

                    <img src="fruta/${fruta.nombre.toLowerCase()}.jpg" width="150">

                    <p>Nombre científico: ${fruta.nombre_cientifico}</p>

                    <p>Origen: ${fruta.origen}</p>

                    <p>Temporada: ${fruta.temporada}</p>

                    <p>${fruta.descripcion}</p>

                </div>
            `;

        });

    });



