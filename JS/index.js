import { apiKey } from "../api.js";
let page = 1;

const films = document.getElementById("films");
const bouton = document.getElementById("chargerPlus")

function chargerFilms()  {
    bouton.disabled = true;
    bouton.textContent = "Chargement...";

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=transformers&page=${page}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "True") {
                data.Search.slice(0, 9).forEach(film => {
                    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${film.imdbID}`)
                        .then(res => res.json())
                        .then(details => {
                            films.innerHTML += `
                                <div class="film">
                                    <img src="${film.Poster !== "N/A" ? film.Poster : "image/poster.jpg"}"
                                    onerror="this.onerror=null;this.src='image/poster.jpg';"
                                     alt="Affiche du film ${film.Title}">
                                    <h3>${film.Title}</h3>
                                    <p>${film.Year}</p>
                                    <p>${details.Plot !== "N/A" ? details.Plot : "Résumé indisponible."}</p>
                                    <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
                                </div>`;
                        });
                });

                page++;
                bouton.disabled = false;
                bouton.textContent = "Charger plus de films";

                if (page * 9 >= Number(data.totalResults)) {
                    bouton.style.display = "none";
                }
            } else {
                bouton.style.display = "none";
            }
        })
        .catch(() => {
            bouton.disabled = false;
            bouton.textContent = "Réessayer";
        });
}

chargerFilms();
bouton.addEventListener("click", chargerFilms);

