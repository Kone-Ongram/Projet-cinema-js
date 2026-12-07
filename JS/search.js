const apiKey = "8991a0cc";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");

function rechercherFilms() {

    const nomFilm = recherche.value.trim();

    if (nomFilm === "") {
        films.innerHTML = "";
        return;
    }

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(nomFilm)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            films.innerHTML = "";

            if (data.Response === "True") {

                const resultat = _.take(data.Search, 9);

                resultat.forEach(function(film) {

                    films.innerHTML += `
                        <div class="film">

                      <img
                     src="${film.Poster !== "N/A" ? film.Poster : "image/poster.jpg"}"
                     alt="${film.Title}"
                     onerror="this.onerror=null;this.src='image/poster.jpg';"
                      >                        

                            <h3>${film.Title}</h3>

                            <a href="movie.html?id=${film.imdbID}">
                                En savoir plus
                            </a>

                        </div>
                    `;

                });

            } else {

                films.innerHTML = "<p>Aucun film trouvé</p>";

            }

        })
        .catch(error => {
            console.log("Erreur :", error);
        });

}

recherche.addEventListener("input", _.debounce(rechercherFilms, 500));
