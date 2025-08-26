// Mostrar datos desde pi.json
const infoPerso = async () => {
    try {
        const respuesta  = await fetch("../json/pi.json");        
        const informacion  = await respuesta.json();
        console.log("Si sirvo", informacion);

        const persona = informacion[0]; 
        const contenedor = document.getElementById("descripcion");
        contenedor.innerHTML = ""; 

        const div = document.createElement("div");
        div.innerHTML = `
            <h2>${persona.nombre}</h2>
            <p><strong>Edad:</strong> ${persona.edad}</p>
            <p><strong>Ciudad:</strong> ${persona.direccion.Ciudad}</p>
            <p><strong>País:</strong> ${persona.direccion.pais}</p>
            <p><strong>Casado:</strong> ${persona.esCasado ? "Sí" : "No"}</p>
            <p><strong>Hobbies:</strong> ${persona.hobbies.join(", ")}</p>
        `;
        contenedor.appendChild(div);

    } catch (error) {
        console.error("Error cargando JSON local:", error);
    }
}

// Mostrar imágenes y títulos desde API Ghibli
const gihbli = async () => {
    try {
        const respuesta = await fetch("https://ghibliapi.vercel.app/films");
        const peliculas = await respuesta.json();
        console.log("Totoro", peliculas);

        const contenedor = document.getElementById("informacion");
        contenedor.innerHTML = ""; 

        peliculas.forEach(pelicula => {
            const div = document.createElement("div");

            const img = document.createElement("img");
            img.src = pelicula.image;
            img.alt = pelicula.title;

            const titulo = document.createElement("p");
            titulo.textContent = pelicula.title;

            div.appendChild(img);
            div.appendChild(titulo);

            contenedor.appendChild(div);
        });

    } catch (error) {
        console.error("Error con la API de Ghibli:", error);
    }
}
