
const movieList = document.getElementById("movieList");

const next = document.getElementById("next");
const prev = document.getElementById("prev");

next.addEventListener("click", () => {
    movieList.scrollBy({
        left: 420,
        behavior: "smooth"
    });
});

prev.addEventListener("click", () => {
    movieList.scrollBy({
        left: -420,
        behavior: "smooth"
    });
});
