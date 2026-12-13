const checkoutItemsList = document.querySelector("#checkout-items");
const checkoutTotalDisplay = document.querySelector("#checkout-total");

const usernameDisplay = document.querySelector("#receipt-username");
const username = localStorage.getItem("loggedInUser");

usernameDisplay.textContent = username || "Customer";

// Load the completed order snapshot from localStorage
const savedReceipt = JSON.parse(localStorage.getItem("lastReceipt") || "null");
const savedCart = savedReceipt && Array.isArray(savedReceipt.items)
    ? savedReceipt.items
    : [];

let finalTotal = 0;

if (savedCart.length === 0) {
    checkoutItemsList.innerHTML = "<li>Your cart is empty.</li>";
} else {
    savedCart.forEach((item) => {
        const subtotal = item.price * item.quantity;
        finalTotal += subtotal;

        const li = document.createElement("li");
        li.innerHTML = `
            <div class="cart-item-top">
                <span>${item.name} (x${item.quantity})</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
        `;
        checkoutItemsList.appendChild(li);
    });
}

checkoutTotalDisplay.textContent = savedReceipt && Number.isFinite(Number(savedReceipt.total))
    ? Number(savedReceipt.total).toFixed(2)
    : finalTotal.toFixed(2);

<<<<<<< HEAD

=======
>>>>>>> dbe96bc (final push fr)
