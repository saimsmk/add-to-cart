// Add all item prices to get the order total.
function getOrderTotal(items) {
    let total = 0;

    items.forEach(function (item) {
        total = total + item.price * item.quantity;
    });

    return total;
}

// Read the cart and show the total price.
const cartItems = JSON.parse(localStorage.getItem("vibeBiteCart")) || [];
const message = document.getElementById("checkoutMessage");
const checkoutForm = document.getElementById("checkoutForm");

document.getElementById("checkoutTotal").textContent = "Rs. " + getOrderTotal(cartItems);

// Do not allow an order if the cart is empty.
if (cartItems.length === 0) {
    message.textContent = "Your cart is empty. Please add items from the menu first.";
    message.hidden = false;
    checkoutForm.hidden = true;
}

// Save the customer details and order, then open the receipt page.
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cartItems.length === 0) {
        return;
    }

    const order = {
        name: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        address: document.getElementById("deliveryAddress").value,
        payment: document.getElementById("paymentMethod").value,
        items: cartItems,
        total: getOrderTotal(cartItems),
        date: new Date().toLocaleString()
    };

    localStorage.setItem("vibeBiteOrder", JSON.stringify(order));
    localStorage.removeItem("vibeBiteCart");
    window.location.href = "receipt.html";
});
