const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const signup_form = document.querySelector(".sign-up-form");
const login_form = document.querySelector(".sign-in-form");

const buttons = document.querySelectorAll('.tabbtn');
const contents = document.querySelectorAll('.tab-content');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    
    buttons.forEach(btn => btn.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));

    button.classList.add('active');
    const targetId = button.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});


if (sign_up_btn && sign_in_btn && container) {
    sign_up_btn.addEventListener("click", () => {
        container.classList.add("sign-up-mode");
    });

    sign_in_btn.addEventListener("click", () => {
        container.classList.remove("sign-up-mode");
    });
}

if (signup_form) {
    signup_form.addEventListener("submit", (event) => {
        event.preventDefault();

        const username = document.querySelector("#signup-username").value.trim();
        const password = document.querySelector("#signup-password").value;

        if (username === "" || password === "") {
            alert("Please fill in both boxes!");
            return;
        }

        if (username.toLowerCase() === "manager") {
            alert("This username is reserved!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let existingUser = users.find(
            (user) => user.username.toLowerCase() === username.toLowerCase()
        );

        if (existingUser) {
            alert("This username already exists!");
            return;
        }

        users.push({ username: username, password: password });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created! You can now log in.");
        signup_form.reset();
        container.classList.remove("sign-up-mode");
    });
}

if (login_form) {
    login_form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.querySelector("#login-username").value.trim();
    const password = document.querySelector("#login-password").value;

    if (username === "" || password === "") {
        alert("Please enter your username and password!");
        return;
    }

    // Manager login
    if (username === "manager" && password === "donuts123") {
        window.location.href = "mandash.html";
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let foundUser = users.find(user =>
        user.username.toLowerCase() === username.toLowerCase() &&
        user.password === password
    );
    if (foundUser) {
        window.location.href = "welcome.html";
    } else {
        alert("Incorrect username or password! Please sign up first.");
    }
});
}

//menu cart
const cartPopup = document.querySelector("#cart-popup");

if (cartPopup) {
    const cartButtons = document.querySelectorAll(".cartbtn");
    const cartItemsList = document.querySelector("#cart-items");
    const cartTotalDisplay = document.querySelector("#cart-total");
    const cartCountDisplay = document.querySelector("#cart-count");
    const checkoutBtn = document.querySelector("#checkout-btn");
    const toggleCartBtn = document.querySelector("#toggle-cart");
    const cartBody = document.querySelector("#cart-body");

    let cart = [];

// Minimize or Expand Cart Pop-up
toggleCartBtn.addEventListener("click", () => {
    cartBody.classList.toggle("hidden");
    toggleCartBtn.textContent = cartBody.classList.contains("hidden") ? "+" : "−";
});

// Add Items to Cart
cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const itemCard = button.closest(".item");
        const name = itemCard.querySelector("p").textContent;
        const price = parseFloat(itemCard.querySelector(".price").textContent);

        const existingItem = cart.find((item) => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        renderCart();
    });
});

//Quantity add and Remove Buttons
cartItemsList.addEventListener("click", (event) => {
    const index = event.target.dataset.index;
    if (index === undefined) return;

    if (event.target.classList.contains("increase-btn")) {
        cart[index].quantity++;
    } else if (event.target.classList.contains("decrease-btn")) {
        cart[index].quantity--;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    } else if (event.target.classList.contains("remove-item-btn")) {
        cart.splice(index, 1);
    }

    renderCart();
});

//Cart List & Totals
function renderCart() {
    cartItemsList.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {
        const itemSubtotal = item.price * item.quantity;
        total += itemSubtotal;
        totalItems += item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            <div class="cart-item-top">
                <span>${item.name}</span>
                <span>$${itemSubtotal.toFixed(2)}</span>
            </div>
            <div class="cart-item-controls">
                <div class="qty-controls">
                    <button class="qty-btn decrease-btn" data-index="${index}">−</button>
                    <span>Qty: ${item.quantity}</span>
                    <button class="qty-btn increase-btn" data-index="${index}">+</button>
                </div>
                <button class="remove-item-btn" data-index="${index}">Remove</button>
            </div>
        `;
        cartItemsList.appendChild(li);
    });

    cartTotalDisplay.textContent = total.toFixed(2);
    cartCountDisplay.textContent = totalItems;
}

checkoutBtn.addEventListener("click", () => {
if (cart.length === 0) {
    alert("Your cart is empty! Add some donuts or drinks first.");
    return;
}
localStorage.setItem("donutCart", JSON.stringify(cart));

window.location.href = "check.html";
});}
