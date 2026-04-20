"use strict";

const movies = [

    {
        id: 1,
        title: "Inception",
        genre: "science-fiction",
        year: 2010,
        duration: 2.28,
        img: "img/inception.webp",
        url: "https://www.imdb.com/title/tt1375666/"
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "action",
        year: 2008,
        duration: 2.32,
        img: "img/the-dark-knight.webp",
        url: "https://www.imdb.com/title/tt0468569/"

    },
    {
        id: 3,
        title: "Forrest Gump",
        genre: "drama",
        year: 1994,
        duration: 2.22,
        img: "img/forrest-gump.webp",
        url: "https://www.imdb.com/title/tt0109830/"
    
    },
    {
        id: 4,
        title: "Superbad",
        genre: "comedy",
        year: 2007,
        duration: 1.53,
        img: "img/superbad.webp",
        url: "https://www.imdb.com/title/tt0829482/"
    },
    {
        id: 5,
        title: "It",
        genre: "horror",
        year: 2017,
        duration: 2.15,
        img: "img/it.webp",
        url: "https://www.imdb.com/title/tt1396484/"
    },
];

const moviesContainer = document.querySelector("#movies-container");

function displayMovies(movielist) {
    if (!moviesContainer) return;
    const html = movielist
        .map((item) => {
            return `
        <article>
            <h2>${item.title}</h2>
            <h3>${item.genre}</h3>
            <p>${item.year}</p>
            <p>${item.duration}</p>
            <figure>
                <img src="${item.img}" alt="${item.title}">
            </figure>
        </article>`;
        })
        .join("");

    moviesContainer.innerHTML = html;
}

displayMovies(movies);

// Henter de HTML-elementer, vi skal arbejde med og gemmer dem i nogle variabler
    const selectedCategory = document.querySelector("#category-select");
    const searchInput = document.querySelector("#gsearch");
    const form = document.querySelector("form");

    function filteredMovies(event) {
    if (event) event.preventDefault();

    const selectedValue =selectedCategory.value
    const searchTerm = searchInput.value.toLowerCase().trim();

    let filtered = movies;

    // filter på kategori
    if (selectedValue !== "alle") {
        filtered = filtered.filter(movie => movie.genre === selectedValue);
    }

    // filterer på søgning
    if (searchTerm !== "") {

        filtered = filtered.filter (movie => movie.title.toLowerCase().includes(searchTerm));
    }

    displayMovies(filtered);
}

// Event listeners
if (selectedCategory) selectedCategory.addEventListener("change", filteredMovies);
if (form) form.addEventListener("submit", filteredMovies);


