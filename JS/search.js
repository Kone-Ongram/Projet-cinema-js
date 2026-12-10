import { apiKey } from "../api.js";
let page = 1;

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");
const bouton = document.getElementById("chargerPlus");
function rechercherFilms() {

    const nomFilm = recherche.value.trim();
   page = 1;
    if (nomFilm === "") {
        films.innerHTML = "";
        return;
    }

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(nomFilm)}&page=${page}`;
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
                    alt="Affiche du film ${film.Title}"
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
function chargerPlus() {
    page++;

    const nomFilm = recherche.value.trim();
    if (nomFilm === "") return;

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(nomFilm)}&page=${page}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "True") {
                data.Search.slice(0, 9).forEach(film => {
                    films.innerHTML += `
                        <div class="film">
                            <img src="${film.Poster !== "N/A" ? film.Poster : "image/poster.jpg"}"
                            onerror="this.onerror=null;this.src='image/poster.jpg';">
                            <h3>${film.Title}</h3>
                            <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
                        </div>`;
                });
            }
        });
}

bouton.addEventListener("click", chargerPlus);