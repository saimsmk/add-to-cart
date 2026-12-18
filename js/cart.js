// Read the saved items from the browser.
function getCartItems() {
    const savedItems = localStorage.getItem("vibeBiteCart");

    if (savedItems === null) {
        return [];
    }

    return JSON.parse(savedItems);
}

// Show the saved items on the cart page.
function showCartItems() {
    const cartItems = getCartItems();
    const itemList = document.getElementById("cartItems");
    const emptyMessage = document.getElementById("emptyCart");
    const summary = document.getElementById("cartSummary");
    const totalText = document.getElementById("cartTotal");
    let totalPrice = 0;

    itemList.innerHTML = "";

    if (cartItems.length === 0) {
        emptyMessage.hidden = false;
        summary.hidden = true;
        return;
    }

    emptyMessage.hidden = true;
    summary.hidden = false;

    cartItems.forEach(function (item) {
        totalPrice = totalPrice + item.price * item.quantity;

        const itemRow = document.createElement("article");
        itemRow.className = "cart-item";
        itemRow.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Rs. ${item.price} each</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Item total: Rs. ${item.price * item.quantity}</p>
            </div>
            <button class="remove-item-btn" type="button" data-id="${item.id}">Remove</button>
        `;
        itemList.appendChild(itemRow);
    });

    totalText.textContent = "Rs. " + totalPrice;

    // Remove an item when its button is clicked.
    const removeButtons = document.querySelectorAll(".remove-item-btn");

    removeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            removeCartItem(Number(button.dataset.id));
        });
    });
}

// Remove one item from the saved cart.
function removeCartItem(itemId) {
    let cartItems = getCartItems();
    cartItems = cartItems.filter(function (item) {
        return item.id !== itemId;
    });

    localStorage.setItem("vibeBiteCart", JSON.stringify(cartItems));
    showCartItems();
}

// Empty the whole cart.
document.getElementById("clearCart").addEventListener("click", function () {
    localStorage.removeItem("vibeBiteCart");
    showCartItems();
});

// Display the cart when the page opens.
showCartItems();
