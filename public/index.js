const send = document.getElementById("formulario_");
const textcont = document.getElementById("contenedortext");
const inputt = document.querySelector(".input-");
const lista = document.querySelector('ul'); 
const preguntas = document.querySelectorAll('.preguntas');
const tilt = document.querySelector(".tilt");
const loader = document.querySelector(".loader");
const text = document.querySelector(".container-text");
const path = document.getElementById("paht");

function limpieza() {
    if (tilt) {
        tilt.classList.remove("tilt");
        tilt.classList.add("mm");
    }
    preguntas.forEach((elemento) => {
        elemento.classList.add("mm");
    });
}

let esPrimerMensaje = true;

function typeUser(texto) {
    const type = document.createElement("div");
    type.classList.add("type");
    type.innerHTML = `<p class="type-conteiner">${texto}</p>`;
    path.append(type);
}

function typeIA(texto) {
    const contenedorIA = document.createElement("p");
    contenedorIA.classList.add("text-res", "type-conteiner");
    contenedorIA.textContent = texto; 
    path.append(contenedorIA);
    path.scrollTop = path.scrollHeight;
}

lista.addEventListener('click', async (evento) => {
  // Evita ejecutar si se hace click en el fondo del <ul> y no en un <li>/botón
  if (!evento.target.classList.contains("preguntas") && evento.target === lista) return;

  limpieza(evento);

  typeUser(evento.target.textContent);

  loader.classList.remove("loader-hidden");

  try {
    const response = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ cuestion: evento.target.textContent })
    });
    
    const data = await response.json();
    loader.classList.add("loader-hidden");

    if (response.ok) {
      esPrimerMensaje = false; 
      text.classList.remove("mm");

      typeIA(data.respuesta); 
    }
  } catch (error) {
    loader.classList.add("loader-hidden");
    console.error("Error en la petición:", error);
  }
});

send.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mensajeUsuario = inputt.value;

    if (!mensajeUsuario.trim()) return;

    limpieza();
    typeUser(mensajeUsuario);
    inputt.value = "";
    
    loader.classList.remove("loader-hidden");
    text.classList.remove("mm");

    try {
        const response = await fetch("http://localhost:3000/", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ cuestion: mensajeUsuario })
        });

        const data = await response.json();
        loader.classList.add("loader-hidden");

        if (response.ok) {
            typeIA(data.respuesta);
        }
    } catch (error) {
        loader.classList.add("loader-hidden");
        console.error("Error al conectar con el backend:", error);
    }   
});