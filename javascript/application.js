import Mustache from "mustachejs";

const url = "https://www.omdbapi.com/?s=lord of the rings&apikey=48727053";
const results = document.getElementById("results");

// Grab the template for the movie card
const movieCardTemplate = document.getElementById("movieCard");

// fetch(url)
//   .then((response) => response.json())
//   .then(({ Search }) => {
//     // iterate over the search array
//     // for each movie, interpolate title, year, poster url into the movie card template
//     Search.forEach((movie) => {
//       // Clone the movie card template
//       const clonedMovieCard = movieCardTemplate.content.cloneNode(true);
//       // Update img src, h2 with the title, year, etc
//       clonedMovieCard.querySelector("img").src = movie.Poster;
//       clonedMovieCard.querySelector("img").alt = `${movie.Title} poster`;
//       clonedMovieCard.querySelector("h2.card-title").innerText = movie.Title;
//       clonedMovieCard.querySelector("p.card-text").innerText = movie.Year;
//       clonedMovieCard.querySelector(
//         "a.btn"
//       ).href = `https://www.imdb.com/title/${movie.imdbID}`;

//       // insert that element into the results
//       results.appendChild(clonedMovieCard);
//     });
//   });

// MustacheJS solution

fetch(url)
  .then((response) => response.json())
  .then((data) => {
    // iterate over the Search array
    // Search.forEach((movie) => {
    //   // for each movie
    //   // get movie template's innerHTML
    //   const movieCardHTML = movieCardTemplate.innerHTML;
    //   // use Mustache to render a card
    //   const card = Mustache.render(movieCardHTML, movie);
    //   // insert that HTML to results
    //   results.insertAdjacentHTML("beforeend", card);
    // });

    const movieCardHTML = movieCardTemplate.innerHTML;
    const renderedCards = Mustache.render(movieCardHTML, data);
    results.insertAdjacentHTML("beforeend", renderedCards);
  });
