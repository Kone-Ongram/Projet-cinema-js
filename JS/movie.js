
import { apiKey } from "../api.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
    document.getElementById("details-film").textContent =
        "Aucun film sélectionné.";
} else {

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`;

    fetch(url)
        .then(response => response.json())
        .then(film => {

            if (film.Response === "False") {
                document.getElementById("details-film").textContent =
                    "Film introuvable.";
                return;
            }

            document.getElementById("titre").textContent = film.Title;

            document.getElementById("poster").src = film.Poster;

            document.getElementById("resume").textContent = film.Plot;

            document.getElementById("genre").textContent =
                "Genre : " + film.Genre;

            document.getElementById("acteurs").textContent =
                "Acteurs : " + film.Actors;

            document.getElementById("note").textContent =
                "Note IMDb : " + film.imdbRating + "/10";

            document.getElementById("dvd").textContent =
                "Sortie DVD : " + film.DVD;

        })
        .catch(error => {
            console.error("Erreur :", error);
        });
}
