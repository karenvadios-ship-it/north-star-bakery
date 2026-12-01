
/* North Star Bakery - Interactive Features */

const bakeryProducts = [
    "Signature Loaf",
    "Pastries",
    "Cakes"
];


let favorites = JSON.parse(localStorage.getItem("bakeryFavorites")) || [];


/* Favorite Products Feature */

const favoriteButtons = document.querySelectorAll("[data-product]");
const favoritesList = document.getElementById("favorites-list");
const favoritesMessage = document.getElementById("favorites-message");

function displayFavorites() {
    favoritesList.innerHTML = "";

    favorites.forEach(function(product) {
        const item = document.createElement("li");
        item.textContent = product;
        favoritesList.appendChild(item);
    });

    if (favorites.length === 0) {
        favoritesMessage.textContent = "No favorites selected yet.";
    } else {
        favoritesMessage.textContent = "Your favorites have been updated!";
    }
}

favoriteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const product = button.dataset.product;

        if (favorites.includes(product)) {
            favorites = favorites.filter(function(item) {
                return item !== product;
            });
        } else if (bakeryProducts.includes(product)) {
            favorites.push(product);
        }

        localStorage.setItem("bakeryFavorites", JSON.stringify(favorites));

        displayFavorites();
    });
});

displayFavorites();
