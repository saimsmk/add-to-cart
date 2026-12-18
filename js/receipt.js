// Load the completed order saved during checkout.
const savedOrder = localStorage.getItem("vibeBiteOrder");
const receiptContent = document.getElementById("receiptContent");

if (savedOrder === null) {
    receiptContent.innerHTML = "<h2>No order receipt found</h2><p>Please place an order before opening this page.</p>";
} else {
    const order = JSON.parse(savedOrder);
    let itemList = "";

    order.items.forEach(function (item) {
        itemList = itemList + "<p>" + item.name + " × " + item.quantity + " — Rs. " + (item.price * item.quantity) + "</p>";
    });

    receiptContent.innerHTML = `
        <h2>Thank you, ${order.name}!</h2>
        <div class="receipt-details">
            <p><strong>Phone:</strong> ${order.phone}</p>
            <p><strong>Delivery address:</strong> ${order.address}</p>
            <p><strong>Payment:</strong> ${order.payment}</p>
            <p><strong>Order date:</strong> ${order.date}</p>
        </div>
        <h2>Items ordered</h2>
        <div class="receipt-items">${itemList}</div>
        <p class="receipt-total">Total: Rs. ${order.total}</p>
    `;
}

// Open the browser's print window for this receipt.
document.getElementById("printReceipt").addEventListener("click", function () {
    window.print();
});
