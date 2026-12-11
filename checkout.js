const checkoutItemsList = document.querySelector("#checkout-items");
const checkoutTotalDisplay = document.querySelector("#checkout-total");
const placeOrderBtn = document.querySelector("#place-order-btn");

// Load saved cart from localStorage
const savedCart = JSON.parse(localStorage.getItem("donutCart")) || [];
let finalTotal = 0;
if (savedCart.length === 0) {
    checkoutItemsList.innerHTML = "<li>Your cart is empty.</li>";
} else {
    savedCart.forEach((item) => {
        const subtotal = item.price * item.quantity;
        finalTotal += subtotal;
    });
}

checkoutTotalDisplay.textContent = finalTotal.toFixed(2);
// Complete the order
placeOrderBtn.addEventListener("click", () => {
    if (savedCart.length === 0) {
        alert("Nothing to order!");
        return;
    }
    window.location.href = "receipt.html";
});