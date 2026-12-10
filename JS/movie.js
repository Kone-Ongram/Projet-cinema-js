  const movieList = document.querySelector(".movie-list");
  console.log("Cinema website is ready!");
  const movies = [
    {
        title: "Oppenheimer",
        year: 2023,
        genre: "Drama"
    },
    {
        title: "Wonka",
        year: 2023,
        genre: "Fantasy"
    },
    {
        title: "Inception",
        year: 2010,
        genre: "Sci-Fi"
    }
];
movies.forEach(movie => {
    movieList.innerHTML += `
        <div class="movie-card">
            <h3>${movie.title}</3>
            <p>${movie.year} | ${movie.genre}</p>
        </div>
    `;
});  