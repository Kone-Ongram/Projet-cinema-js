const apiKey = "8991a0cc";

const url = `https://www.omdbapi.com/?apikey=8991a0cc&s=transformers&page=1`;

fetch(url)
    .then(response => response.json())
    .then(data => {
       data.Search.slice(0, 9).forEach(film => {

            document.getElementById("films").innerHTML += `
                <div class="film">
                    <img src="${film.Poster}">
                    <h3>${film.Title}</h3>
                    <p>${film.Year}</p>
                    <a href="movie.html?id=${film.imdbID}">
                        En savoir plus
                    </a>
                </div>
            `;

        });
    });
