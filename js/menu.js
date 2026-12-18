// Find the category buttons and menu cards on the page.
const categoryButtons = document.querySelectorAll(".category-btn");
const menuCards = document.querySelectorAll(".menu-card");
const noResults = document.getElementById("noResults");

// Show only the menu cards in the selected category.
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedCategory = button.dataset.category;
        let visibleCards = 0;

        categoryButtons.forEach(function (categoryButton) {
            categoryButton.classList.remove("active");
        });
        button.classList.add("active");

        menuCards.forEach(function (card) {
            if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
                card.style.display = "block";
                visibleCards = visibleCards + 1;
            } else {
                card.style.display = "none";
            }
        });

        noResults.hidden = visibleCards > 0;
    });
});

// Add a selected item to the shopping cart saved in this browser.
const cartButtons = document.querySelectorAll(".add-cart-btn");

cartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const itemId = Number(button.dataset.id);
        const itemName = button.dataset.name;
        const itemPrice = Number(button.dataset.price);
        const itemImage = button.dataset.image;
        let cart = JSON.parse(localStorage.getItem("vibeBiteCart")) || [];
        let itemFound = false;

        cart.forEach(function (item) {
            if (item.id === itemId) {
                item.quantity = item.quantity + 1;
                itemFound = true;
            }
        });

        if (itemFound === false) {
            cart.push({
                id: itemId,
                name: itemName,
                price: itemPrice,
                image: itemImage,
                quantity: 1
            });
        }

        localStorage.setItem("vibeBiteCart", JSON.stringify(cart));
        alert(itemName + " added to cart!");
    });
});
