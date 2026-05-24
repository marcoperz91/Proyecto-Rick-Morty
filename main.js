//Creamos la funcion para imprimir las tarjetas
function montarTarjeta(p) {
    //creamos los elementos html adaptados para una card en bootstrap
    const tarjeta = document.createElement("div");
    const image = document.createElement("img");
    const body = document.createElement("div");
    const bodyText = document.createElement("p");
    const estadoBodyText = document.createElement("p");

    //añadimos atributos a los elementos
    image.setAttribute("src", p.image);
    image.setAttribute("alt", p.name);

    //añadimos clases a los elementos
    tarjeta.classList.add("card");
    image.classList.add("card-img-top");
    body.classList.add("card-body");
    bodyText.classList.add("card-text");
    estadoBodyText.classList.add("estado");

    //definimos el texto que irá en la card
    bodyText.textContent = p.name;
    estadoBodyText.textContent = p.status;
    if (p.status === "Alive") {
        estadoBodyText.classList.add("text-success");
    }
    if (p.status === "Dead") {
        estadoBodyText.classList.add("text-danger");
    }
    if (p.status === "unknown") {
        estadoBodyText.classList.add("text-unknown");
    }
    //añadimos la imagen a la card
    tarjeta.prepend(image);
    tarjeta.append(body);
    body.prepend(bodyText, estadoBodyText);

    //selecciono el contenedor de mi página web donde voy a insertar todo
    const container = document.querySelector("#container");

    //añado la tarjeta en el contenedor final de mi página web
    container.prepend(tarjeta);
}


//Por defecto iniciaremos con la página 1 y name y status en blanco para abarcar todos.
let paginaActual = 1;
let totalPaginas = 1;
let name = "";
let status = "";


//Hacemos la funcion principal con 3 variables, 1 para paginacion y 2 para filtrado segun nombre y status 
function navegarPaginas(paginaActual, name, status) {
    //selecciono el contenedor de mi página web donde voy a insertar todo y limpiamos
    const container = document.querySelector("#container");
    container.innerHTML = "";
    //modificamos el numero de pagina en la API y ejecutamos la funcion montar tarjeta
    fetch(`https://rickandmortyapi.com/api/character/?page=${paginaActual}&name=${name}&status=${status}`)
        .then(response => {
            //si la respuesta no es correcta
            if (!response.ok) {
                //error 404
                if (response.status === 404) {
                    throw new Error("No se encontraron personajes");
                }
                //otros errores
                throw new Error("Error en la API");
            }
            return response.json();
        })
        .then(data => {
            //asignamos un valor al numero total de paginas
            totalPaginas = data.info.pages;
            //ejecutamos la funcion montar tarjeta para cada personaje de la pagina
            data.results.forEach(personaje => {
                montarTarjeta(personaje);
            });
            //deshabilitamos los botones de navegacion cuando no haya previa ni siguiente
            anterior.disabled = paginaActual === 1;
            siguiente.disabled = paginaActual === totalPaginas;
        })
        .catch(error => {
            const container = document.querySelector("#container");
            //limpiamos contenido anterior
            container.innerHTML = "";
            //creamos mensaje de error
            const mensaje = document.createElement("p");
            mensaje.textContent = error.message;
            mensaje.classList.add("text-danger", "fs-4", "text-center");
            container.append(mensaje);
            console.error(error);
        });
}
navegarPaginas(paginaActual, name, status);


//seleccionamos cada botón
const anterior = document.getElementById("prevBtn");
const siguiente = document.getElementById("nextBtn");

//hacemos que ejecute la funcion navegar cuando el evento sea click
anterior.addEventListener('click', () => {
    if (paginaActual > 1) {
        paginaActual--;
        navegarPaginas(paginaActual, name, status);
    }
});

siguiente.addEventListener('click', () => {
    if (paginaActual < totalPaginas) {
        paginaActual++;
        navegarPaginas(paginaActual, name, status);
    }
});


//Seleccionamos el buscador de texto
let input = document.getElementById('exampleFormControlInput1');

//seleccionamos el desplegable de status
let select = document.getElementById('filtroEstado');

//ejecutamos la funcion montarTarjeta con cada input en el buscador y cada seleccion del desplegable de status
input.addEventListener('input', () => {
    name = input.value;
    status = select.value === "Todos"
        ? ""
        : select.value;
    paginaActual = 1;
    navegarPaginas(paginaActual, name, status);
});

select.addEventListener('change', () => {
    name = input.value;
    status = select.value === "Todos"
        ? ""
        : select.value;
    paginaActual = 1;
    navegarPaginas(paginaActual, name, status);
});
