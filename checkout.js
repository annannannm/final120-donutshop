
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
    window.location.href = "receipt.html"; // Return to menu (update filename if needed)
});


let selectedOrderType = "";
let selectedPaymentMethod = "";

function setOrderType(orderType){
    selectedOrderType = orderType;
    selectedPaymentMethod = "";
    const fill = document.getElementById("order-option");
    const paymentOption = document.getElementById("payment-option");
    paymentOption.innerHTML = "";

    if (orderType === "pickup"){
        fill.innerHTML = `
        <h3>Payment Method:</h3>
                <button onclick="setPaymentMethod('cash')" id="cash-btn" class="checkout-btn">Cash</button>
                <button onclick="setPaymentMethod('card')" id="card-btn" class="checkout-btn">Card</button>

            `;
    }

    if (orderType === "delivery"){
        fill.innerHTML = `
        <h3>Payment Method:</h3>
                <button  id = "cash-null" class = "checkout-btn">No Cash Payment For Delivery</button>
                <button onclick="setPaymentMethod('card')" id="card-btn" class="checkout-btn">Card</button>
                <h3>Delivery Address:</h3>
                <input type="text" id="delivery-address" placeholder="Enter your address" required> 
                `;
            
    }
}

function setPaymentMethod(method){
    selectedPaymentMethod = method;
    const fill = document.getElementById("payment-option");
    const deliveryFee = document.getElementById("delivery-fee")
    const tip = document.getElementById("tip")

    if (method === "cash"){
        fill.innerHTML = `
            <h3>Cash Payment</h3>
            <p>Please pay at the counter.</p>
        `;
    }

    if (method === "card"){
        let subtotal = document.getElementById("checkout-total")

        fill.innerHTML = `
            <h3>Card Payment</h3>
            <p>Please enter your card details below:</p>
            <form id="card-payment-form">
                <input type="text" id="card-number" placeholder="Card Number" required>
                <input type="text" id="card-expiry" placeholder="MM/YY" required>
                <input type="text" id="card-cvc" placeholder="CVC" required>
            </form>
        `
        deliveryFee.innerHTML = `
        <p> Delivery Fee = $4.99`
        
        
        tip.innerHTML = `
        <form>
        <input type "number" id= "tip" placeholder= "Tip?"
        </form>`;

        tip.addEventListener("input", () =>{
            const tipAmount = Number(tip.value) || 0;
            updateDeliveryTotal(subtotal, tipAmount)
        })
        
    }
}
function updateDeliveryTotal(subtotal,tipAmount) {
    total = subtotal + 4.99 + tipAmount
    let Newtotal = document.getElementById("checkout-total")
    Newtotal.innerHTML = `${Newtotal}`

}