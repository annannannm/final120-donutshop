const checkoutItemsList = document.querySelector("#checkout-items");
const checkoutTotalDisplay = document.querySelector("#checkout-total");

const usernameDisplay = document.querySelector("#receipt-username");
const username = localStorage.getItem("loggedInUser");

usernameDisplay.textContent = username || "Customer";

// Load saved cart from localStorage
const savedCart = JSON.parse(localStorage.getItem("donutCart")) || [];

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

checkoutTotalDisplay.textContent = finalTotal.toFixed(2);