/* ==========================================
   P-Restaurant Services
   Menu Module
========================================== */

/* Default Menu Data */

const menuItems = [
    {
        id: 1,
        name: "Paneer Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
    },
    {
        id: 2,
        name: "Veg Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    },
    {
        id: 3,
        name: "French Fries",
        category: "Snacks",
        price: 99,
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800"
    },
    {
        id: 4,
        name: "Pasta",
        category: "Italian",
        price: 199,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
    },
    {
        id: 5,
        name: "Healthy Salad",
        category: "Salad",
        price: 179,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
    },
    {
        id: 6,
        name: "Cold Coffee",
        category: "Beverage",
        price: 129,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
    }
];

/* Save menu to localStorage if not already present */

if (!localStorage.getItem("menuItems")) {
    localStorage.setItem(
        "menuItems",
        JSON.stringify(menuItems)
    );
}

/* Get Menu Items */

function getMenuItems() {
    return JSON.parse(
        localStorage.getItem("menuItems")
    ) || [];
}

/* Display Menu */

function displayMenu(containerId) {

    const container =
        document.getElementById(containerId);

    if (!container) return;

    const items = getMenuItems();

    container.innerHTML = "";

    items.forEach(item => {

        container.innerHTML += `
            <div class="card">

                <img src="${item.image}"
                     alt="${item.name}">

                <div class="card-content">

                    <h3>${item.name}</h3>

                    <p>${item.category}</p>

                    <p><strong>₹${item.price}</strong></p>

                    <button
                        class="btn"
                        onclick="addToCart(${item.id})">
                        Add To Cart
                    </button>

                </div>

            </div>
        `;
    });
}

/* Search Menu */

function searchMenu(keyword, containerId) {

    const items = getMenuItems();

    const filteredItems =
        items.filter(item =>
            item.name
                .toLowerCase()
                .includes(
                    keyword.toLowerCase()
                )
        );

    const container =
        document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    filteredItems.forEach(item => {

        container.innerHTML += `
            <div class="card">

                <img src="${item.image}"
                     alt="${item.name}">

                <div class="card-content">

                    <h3>${item.name}</h3>

                    <p>${item.category}</p>

                    <p><strong>₹${item.price}</strong></p>

                    <button
                        class="btn"
                        onclick="addToCart(${item.id})">
                        Add To Cart
                    </button>

                </div>

            </div>
        `;
    });
}

/* Add Item To Cart */

function addToCart(id) {

    const items = getMenuItems();

    const item =
        items.find(
            product => product.id === id
        );

    if (!item) return;

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    const existingItem =
        cart.find(
            product => product.id === id
        );

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            ...item,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(
        item.name +
        " added to cart successfully!"
    );

    updateCartCount();
}

/* Cart Count */

function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {
        cartCount.innerText = totalItems;
    }
}

/* Filter By Category */

function filterCategory(category, containerId) {

    const items = getMenuItems();

    if (category === "All") {
        displayMenu(containerId);
        return;
    }

    const filtered =
        items.filter(
            item => item.category === category
        );

    const container =
        document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    filtered.forEach(item => {

        container.innerHTML += `
            <div class="card">

                <img src="${item.image}"
                     alt="${item.name}">

                <div class="card-content">

                    <h3>${item.name}</h3>

                    <p>${item.category}</p>

                    <p><strong>₹${item.price}</strong></p>

                    <button
                        class="btn"
                        onclick="addToCart(${item.id})">
                        Add To Cart
                    </button>

                </div>

            </div>
        `;
    });
}

/* Initialize Cart Counter */

document.addEventListener(
    "DOMContentLoaded",
    function () {
        updateCartCount();
    }
);