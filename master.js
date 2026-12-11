//<!- WELCOME PAGE -->


const sign_up_btn = document.querySelector("#sign-up-btn");
const sign_in_btn = document.querySelector("#sign-in-btn");
const container = document.querySelector(".container");

const signup_form = document.querySelector(".sign-up-form");
const login_form = document.querySelector(".sign-in-form");

if (sign_up_btn && sign_in_btn && container && signup_form && login_form) {
    sign_up_btn.addEventListener("click", () => {
        container.classList.add("sign-up-mode");
    });

    sign_in_btn.addEventListener("click", () => {
        container.classList.remove("sign-up-mode");
    });

    signup_form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.querySelector("#signup-username").value.trim();
    const password = document.querySelector("#signup-password").value;
    const name = document.querySelector("#login-name").value.trim();

    if (username === "" || password === "") {
        alert("Please fill in both boxes!");
        return;
    }

    if (username.toLowerCase() === "manager") {
        alert("This username is reserved!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existingUser = users.find(user => 
        user.username.toLowerCase() === username.toLowerCase()
    );
    if (existingUser) {
        alert("This username already exists!");
        return;
    }

    users.push({
        username: username,
        password: password,
        name: name
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created! You can now log in.");

    signup_form.reset();
    container.classList.remove("sign-up-mode");
    });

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
    localStorage.setItem("loggedInUser", foundUser.name);
        window.location.href = "welcome.html";
    } else {
        alert("Incorrect username or password! Please sign up first.");
    }
    });
}


//MANAGER MENU PAGE

const MENU_STORAGE_KEY = "menuItems";
const MENU_DEFAULTS_MIGRATED_KEY = "menuDefaultsMigrated";

class MenuItem {
    constructor(id, name, category, price, stock, image) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.image = image;
    }
}

class MenuManager {
    constructor() {
        this.menuElement = document.getElementById("menu-container");
        this.formElement = document.getElementById("form-container");
        this.customerMenus = {
            donut: document.getElementById("customer-donut-items"),
            drink: document.getElementById("customer-drink-items")
        };
        this.selectedIds = { donut: "", drink: "" };
        this.editing = false;
        this.items = this.loadItems();
        this.render();
    }

    getDefaultItems() {
        return [
            new MenuItem("default-donut-strawberry-frosted", "Strawberry Frosted Sprinkles", "donut", 2.99, null, "images/pinkdonut.png"),
            new MenuItem("default-donut-cross", "Cross Donut", "donut", 4.99, null, "images/plusdonut.png"),
            new MenuItem("default-donut-purple-jelly", "Purple Jelly Donut", "donut", 3.99, null, "images/purpledonut.png"),
            new MenuItem("default-donut-zuudddeee", 'The "zuudddeee" Donut', "donut", 5.99, null, "images/pinkdonut.png"),
            new MenuItem("default-donut-turkey-bacon", "Turkey Bacon Donut", "donut", 7.99, null, "images/donutlogo.png"),
            new MenuItem("default-donut-donut-donut", "Donut Donut", "donut", 10.99, null, "images/donutlogo.png"),
            new MenuItem("default-donut-fronut", "Fronut Donut", "donut", 4.99, null, "images/pinkdonut.png"),
            new MenuItem("default-donut-chill", "Chill Donut", "donut", 2.99, null, "images/purpledonut.png"),
            new MenuItem("default-donut-i-donut-know", "I Donut Know", "donut", 6.99, null, "images/plusdonut.png"),
            new MenuItem("default-donut-chocolate", "Chocolate Donut", "donut", 2.99, null, "images/donutlogo.png"),
            new MenuItem("default-drink-sweet-matcha-latte", "Sweet Matcha Latte", "drink", 8.99, null, "drinks/—Pngtree—iced matcha latte layered green_21499629.png"),
            new MenuItem("default-drink-tiramisu-delight", "Tiramisu Delight", "drink", 13.99, null, "drinks/—Pngtree—delicious iced coffee drink with_23500055.png"),
            new MenuItem("default-drink-strawberry-banana-smoothie", "Strawberry Banana Smoothie", "drink", 6.99, null, "drinks/pngtree-pink-smoothie-with-whipped-cream-strawberries-and-banana-in-a-plastic-png-image_16671763.png"),
            new MenuItem("default-drink-strawberry-dragonfruit-smoothie", "Strawberry Dragonfruit Smoothie", "drink", 6.99, null, "drinks/pngtree-sweet-strawberry-smoothie-with-a-burst-of-flavor-perfect-for-refreshing-png-image_13402838.png"),
            new MenuItem("default-drink-carmel-latte", "Carmel Latte", "drink", 5.99, null, "drinks/pngtree-coffee-ice-drink-soft-with-milk-plastic-cup-png-image_14621829.avif"),
            new MenuItem("default-drink-pineapple-mango-refresher", "Pineapple Mango Refresher", "drink", 7.99, null, "drinks/pngtree-pineapple-refresh-drink-png-image_14689633.png"),
            new MenuItem("default-drink-matcha-mango-swirl", "Matcha Mango Swirl", "drink", 12.99, null, "drinks/pngtree-layered-matcha-mango-smoothie-with-whipped-cream-an.png"),
            new MenuItem("default-drink-pink-lady-mocktail", "Pink Lady Mocktail", "drink", 7.99, null, "drinks/pngtree-a-tropical-cocktail-with-pink-drink-and-flower-on-the-side-png-image_13520309.png"),
            new MenuItem("default-drink-strawberry-milkshake", "Strawberry Milkshake", "drink", 9.99, null, "drinks/a-strawberry-milkshake-with-whipped-cream-and-a-straw-free-png.webp"),
            new MenuItem("default-drink-shirley-temple", "Shirley Temple", "drink", 4.99, null, "drinks/Shirly-Temple-of-Doom-1-scaled-1.png")
        ];
    }

    loadItems() {
        let items = JSON.parse(localStorage.getItem(MENU_STORAGE_KEY)) || [];

        if (localStorage.getItem(MENU_DEFAULTS_MIGRATED_KEY) !== "true") {
            const defaults = this.getDefaultItems();
            for (let i = 0; i < defaults.length; i++) {
                const exists = items.some(item => item.id === defaults[i].id);
                if (!exists) {
                    items.push(defaults[i]);
                }
            }
            localStorage.setItem(MENU_DEFAULTS_MIGRATED_KEY, "true");
            localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
        }

        return items;
    }

    saveItems() {
        localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(this.items));
    }

    getCategory(item) {
        return item.category === "drink" ? "drink" : "donut";
    }

    createCard(item, isManager) {
        const card = document.createElement("div");
        card.className = "item";

        const image = document.createElement("img");
        image.className = "card-img";
        image.src = item.image;
        image.alt = item.name;

        const name = document.createElement("p");
        name.className = "card-title";
        name.textContent = item.name;

        const price = document.createElement("h2");
        price.className = "card-price";
        price.textContent = `$${Number(item.price).toFixed(2)}`;

        const stock = document.createElement("p");
        stock.className = "card-stock";
        stock.textContent = item.stock == null ? "" : `Stock: ${item.stock}`;

        card.append(image, name, price, stock);

        const button = document.createElement("button");
        if (isManager) {
            button.className = "remove-btn";
            button.textContent = "Remove From Menu";
            button.addEventListener("click", () => this.removeItem(item.id));
        } else {
            button.className = "cartbtn";
            button.textContent = "Add Too Cart";
        }
        card.appendChild(button);
        return card;
    }

    createInput(labelText, type, value, required) {
        const label = document.createElement("label");
        label.textContent = labelText;

        const input = document.createElement("input");
        input.type = type;
        input.value = value == null ? "" : value;
        input.required = required;
        label.appendChild(input);
        return { label: label, input: input };
    }

    createEditor(item) {
        const form = document.createElement("form");
        form.className = "menu-editor";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        form.appendChild(image);

        const name = this.createInput("Name", "text", item.name, true);
        const price = this.createInput("Price", "number", item.price, true);
        price.input.step = "0.01";
        const stock = this.createInput("Stock", "number", item.stock, false);
        const newImage = this.createInput("Replace image (optional)", "file", "", false);
        newImage.input.accept = "image/*";

        const categoryLabel = document.createElement("label");
        categoryLabel.textContent = "Category";
        const category = document.createElement("select");
        const donutOption = document.createElement("option");
        donutOption.value = "donut";
        donutOption.textContent = "Donut";
        const drinkOption = document.createElement("option");
        drinkOption.value = "drink";
        drinkOption.textContent = "Drink";
        category.append(donutOption, drinkOption);
        category.value = this.getCategory(item);
        categoryLabel.appendChild(category);

        form.append(name.label, price.label, stock.label, categoryLabel, newImage.label);

        const saveButton = document.createElement("button");
        saveButton.type = "submit";
        saveButton.textContent = "Save Changes";
        form.appendChild(saveButton);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove From Menu";
        removeButton.addEventListener("click", () => this.removeItem(item.id));
        form.appendChild(removeButton);

        form.addEventListener("submit", event => {
            event.preventDefault();
            const updatedItem = new MenuItem(
                item.id,
                name.input.value.trim(),
                category.value,
                Number(price.input.value),
                stock.input.value === "" ? null : Number(stock.input.value),
                item.image
            );

            const imageFile = newImage.input.files[0];
            if (imageFile) {
                const reader = new FileReader();
                reader.onload = () => {
                    updatedItem.image = reader.result;
                    this.updateItem(updatedItem);
                };
                reader.onerror = () => alert("Unable to read the selected image.");
                reader.readAsDataURL(imageFile);
            } else {
                this.updateItem(updatedItem);
            }
        });

        return form;
    }

    renderEditor() {
        this.menuElement.innerHTML = "";
        const categories = ["donut", "drink"];

        for (let i = 0; i < categories.length; i++) {
            const category = categories[i];
            const panel = document.createElement("section");
            panel.className = "menu-category-editor";

            const heading = document.createElement("h2");
            heading.textContent = category === "donut" ? "Donuts" : "Drinks";

            const select = document.createElement("select");
            const blankOption = document.createElement("option");
            blankOption.value = "";
            blankOption.textContent = `Choose a ${category}`;
            select.appendChild(blankOption);

            const categoryItems = this.items.filter(item => this.getCategory(item) === category);
            for (let j = 0; j < categoryItems.length; j++) {
                const option = document.createElement("option");
                option.value = String(categoryItems[j].id);
                option.textContent = categoryItems[j].name;
                select.appendChild(option);
            }

            let selectedItem = null;
            for (let j = 0; j < categoryItems.length; j++) {
                if (String(categoryItems[j].id) === this.selectedIds[category]) {
                    selectedItem = categoryItems[j];
                    break;
                }
            }
            select.value = selectedItem ? String(selectedItem.id) : "";

            const editor = document.createElement("div");
            if (selectedItem) {
                editor.appendChild(this.createEditor(selectedItem));
            }

            select.addEventListener("change", () => {
                this.selectedIds[category] = select.value;
                this.render();
            });

            panel.append(heading, select, editor);
            this.menuElement.appendChild(panel);
        }
    }

    render() {
        if (this.menuElement) {
            if (this.editing) {
                this.renderEditor();
            } else {
                this.menuElement.innerHTML = "";
                for (let i = 0; i < this.items.length; i++) {
                    this.menuElement.appendChild(this.createCard(this.items[i], true));
                }
            }
        }

        for (let category in this.customerMenus) {
            const customerMenu = this.customerMenus[category];
            if (!customerMenu) {
                continue;
            }
            customerMenu.innerHTML = "";
            for (let i = 0; i < this.items.length; i++) {
                if (this.getCategory(this.items[i]) === category) {
                    customerMenu.appendChild(this.createCard(this.items[i], false));
                }
            }
        }
    }

    addItem() {
        const selectedCategory = document.querySelector('input[name="tab-choice"]:checked');
        const name = document.getElementById("item-title").value.trim();
        const price = document.getElementById("item-price").value;
        const stock = document.getElementById("item-stock").value;
        const imageFile = document.getElementById("item-image").files[0];

        if (!selectedCategory || !imageFile) {
            alert("Choose a category and image for the item.");
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const item = new MenuItem(
                Date.now(),
                name,
                selectedCategory.value,
                Number(price),
                Number(stock),
                reader.result
            );
            this.items.push(item);
            this.saveItems();
            this.render();
            document.getElementById("add-item-input").reset();
        };
        reader.onerror = () => alert("Unable to read the selected image.");
        reader.readAsDataURL(imageFile);
    }

    updateItem(updatedItem) {
        for (let i = 0; i < this.items.length; i++) {
            if (this.items[i].id === updatedItem.id) {
                const oldCategory = this.getCategory(this.items[i]);
                this.items[i] = updatedItem;
                if (oldCategory !== updatedItem.category) {
                    this.selectedIds[oldCategory] = "";
                }
                this.selectedIds[updatedItem.category] = String(updatedItem.id);
                this.saveItems();
                this.render();
                return;
            }
        }
        alert("This menu item no longer exists.");
    }

    removeItem(id) {
        const keptItems = [];
        for (let i = 0; i < this.items.length; i++) {
            if (this.items[i].id !== id) {
                keptItems.push(this.items[i]);
            }
        }
        this.items = keptItems;
        this.saveItems();
        this.render();
    }

    showAddForm() {
        if (!this.formElement) {
            return;
        }

        this.formElement.innerHTML = `
            <form class="form" id="add-item-input">
                <div class="tab-choice">
                    <label><input type="radio" name="tab-choice" value="donut" required> Donut</label>
                    <label><input type="radio" name="tab-choice" value="drink" required> Drink</label>
                </div>
                <input type="text" id="item-title" placeholder="Item Name" required>
                <input type="number" id="item-price" step="0.01" placeholder="Item Price" required>
                <input type="file" id="item-image" accept="image/*" required>
                <input type="number" id="item-stock" placeholder="Stock Amt" required>
                <button type="submit">Add to Menu</button>
            </form>
        `;

        document.getElementById("add-item-input").addEventListener("submit", event => {
            event.preventDefault();
            this.addItem();
        });
    }

    toggleEditor() {
        if (!this.menuElement) {
            return;
        }
        this.editing = !this.editing;
        this.menuElement.hidden = !this.editing;
        document.getElementById("edit-menu-label").textContent =
            this.editing ? "Close Menu Editor" : "Edit Menu";
        this.render();
    }

    toggleEditor() {
        if (!this.menuElement) {
            return;
        }
        this.editing = !this.editing;
        this.menuElement.hidden = !this.editing;
        document.getElementById("edit-menu-label").textContent =
            this.editing ? "Close Menu Editor" : "Edit Menu";
        this.render();
    }
}

const menuManager = new MenuManager();
const totalRevenue = parseFloat(localStorage.getItem("totalRevenue")) || 0;

function displayForm() {
    menuManager.showAddForm();
}

function addMenuItem() {
    menuManager.addItem();
}

function editMenu() {
    menuManager.toggleEditor();
}



    // <!-- CUSTOMER MENU PAGE -->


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


// CUSTOMER CART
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

    toggleCartBtn.addEventListener("click", () => {
        cartBody.classList.toggle("hidden");
        toggleCartBtn.textContent = cartBody.classList.contains("hidden") ? "+" : "−";
    });

    cartButtons.forEach(button => {
        button.addEventListener("click", () => {
            const itemCard = button.closest(".item");
            const name = itemCard.querySelector(".card-title, p").textContent;
            const priceText = itemCard.querySelector(".price, .card-price").textContent;
            const price = Number(priceText.replace(/[^0-9.-]/g, ""));
            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            renderCart();
        });
    });

    cartItemsList.addEventListener("click", event => {
        const target = event.target;
        const index = Number(target.dataset.index);
        if (!Number.isInteger(index) || !cart[index]) return;

        if (target.classList.contains("increase-btn")) {
            cart[index].quantity++;
        } else if (target.classList.contains("decrease-btn")) {
            cart[index].quantity--;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        } else if (target.classList.contains("remove-item-btn")) {
            cart.splice(index, 1);
        } else {
            return;
        }

        renderCart();
    });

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
    });
}



///CHECKOUT

const checkoutItemsList = document.querySelector("#checkout-items");
const checkoutTotalDisplay = document.querySelector("#checkout-total");
const placeOrderBtn = document.querySelector("#place-order-btn");

if (checkoutItemsList && checkoutTotalDisplay) {
    const savedCart = JSON.parse(localStorage.getItem("donutCart")) || [];
    let finalTotal = 0;

    if (savedCart.length === 0) {
        checkoutItemsList.innerHTML = "<li>Your cart is empty.</li>";
    } else {
        savedCart.forEach(item => {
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

    if (placeOrderBtn) {
        placeOrderBtn.addEventListener("click", () => {
            if (savedCart.length === 0) {
                alert("Nothing to order!");
                return;
            }

            alert("Order placed! Thank you for shopping at Donut Shop!");
            localStorage.removeItem("donutCart");
            window.location.href = "index.html";
            viewRevenue();
        });
    }
}

function viewRevenue(){
    let revbox = document.getElementById("rev-box");
    revbox.textContent = "Total Revenue: $" + totalRevenue.toFixed(2);
    totalRevenue = 0;
    totalRevenue += finalTotal;
    localStorage.setItem("totalRevenue", totalRevenue.toFixed(2));
}
    