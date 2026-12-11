
const checkoutItemsList = document.querySelector("#checkout-items");
const checkoutTotalDisplay = document.querySelector("#checkout-total");
const placeOrderBtn = document.querySelector("#place-order-btn");

// Load saved cart from localStorage
const savedCart = JSON.parse(localStorage.getItem("donutCart")) || [];
    `v `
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

// Complete the order
placeOrderBtn.addEventListener("click", () => {
    if (savedCart.length === 0) {
        alert("Nothing to order!");
        return;
    }

    alert(`Order placed! Thank you for shopping at Donut Shop!`);
    localStorage.removeItem("donutCart"); // Clear saved cart
    window.location.href = "index.html"; // Return to menu (update filename if needed)
});