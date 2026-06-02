/* ==========================================
   P-Restaurant Services
   Cart & Order Management Module
========================================== */

/* Get Cart */

function getCart() {
    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];
}

/* Save Cart */

function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

/* Display Cart */

function displayCart(containerId, totalId) {

    const container =
        document.getElementById(containerId);

    const totalElement =
        document.getElementById(totalId);

    if (!container) return;

    const cart = getCart();

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty</h2>
                <p>Add some delicious food from the menu.</p>
            </div>
        `;

        if (totalElement) {
            totalElement.innerHTML = "₹0";
        }

        return;
    }

    let grandTotal = 0;

    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        grandTotal += itemTotal;

        container.innerHTML += `
            <div class="cart-item">

                <div class="item-details">
                    <h3>${item.name}</h3>

                    <p>
                        Price: ₹${item.price}
                    </p>

                    <p>
                        Quantity: ${item.quantity}
                    </p>

                    <p>
                        Item Total:
                        ₹${itemTotal}
                    </p>
                </div>

                <div class="cart-actions">

                    <button
                        class="btn"
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                    <button
                        class="btn"
                        onclick="decreaseQuantity(${index})">
                        -
                    </button>

                    <button
                        class="btn"
                        onclick="removeFromCart(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    if (totalElement) {
        totalElement.innerHTML =
            "₹" + grandTotal;
    }
}

/* Increase Quantity */

function increaseQuantity(index) {

    let cart = getCart();

    cart[index].quantity++;

    saveCart(cart);

    refreshCart();
}

/* Decrease Quantity */

function decreaseQuantity(index) {

    let cart = getCart();

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    }

    saveCart(cart);

    refreshCart();
}

/* Remove Item */

function removeFromCart(index) {

    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    refreshCart();
}

/* Clear Cart */

function clearCart() {

    localStorage.removeItem("cart");

    refreshCart();

    alert("Cart cleared successfully.");
}

/* Calculate Total */

function calculateTotal() {

    const cart = getCart();

    let total = 0;

    cart.forEach(item => {

        total +=
            item.price * item.quantity;
    });

    return total;
}

/* Place Order */

function placeOrder() {

    const cart = getCart();

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;
    }

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "loggedInUser"
            )
        );

    const order = {

        orderId:
            "ORD" +
            Date.now(),

        customer:
            currentUser
                ? currentUser.name
                : "Guest",

        email:
            currentUser
                ? currentUser.email
                : "Guest",

        items: cart,

        total:
            calculateTotal(),

        status:
            "Pending",

        date:
            new Date()
                .toLocaleString()
    };

    let orders =
        JSON.parse(
            localStorage.getItem(
                "orders"
            )
        ) || [];

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    localStorage.removeItem(
        "cart"
    );

    alert(
        "Order Placed Successfully!\n\n" +
        "Order ID: " +
        order.orderId +
        "\nTotal: ₹" +
        order.total
    );

    window.location.reload();
}

/* Order History */

function getOrders() {

    return JSON.parse(
        localStorage.getItem("orders")
    ) || [];
}

/* Display Orders */

function displayOrders(containerId) {

    const container =
        document.getElementById(containerId);

    if (!container) return;

    const orders = getOrders();

    if (orders.length === 0) {

        container.innerHTML =
            "<p>No orders found.</p>";

        return;
    }

    container.innerHTML = "";

    orders.forEach(order => {

        container.innerHTML += `
            <div class="order-card">

                <h3>
                    Order ID:
                    ${order.orderId}
                </h3>

                <p>
                    Customer:
                    ${order.customer}
                </p>

                <p>
                    Date:
                    ${order.date}
                </p>

                <p>
                    Status:
                    ${order.status}
                </p>

                <p>
                    Total:
                    ₹${order.total}
                </p>

            </div>
        `;
    });
}

/* Refresh Cart */

function refreshCart() {

    if (
        document.getElementById(
            "cartContainer"
        )
    ) {

        displayCart(
            "cartContainer",
            "totalAmount"
        );
    }
}

/* Cart Counter */

function updateCartBadge() {

    const cart = getCart();

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;
    });

    const badge =
        document.getElementById(
            "cartCount"
        );

    if (badge) {

        badge.innerText = count;
    }
}

/* Initialize */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCartBadge();

        if (
            document.getElementById(
                "cartContainer"
            )
        ) {

            displayCart(
                "cartContainer",
                "totalAmount"
            );
        }
    }
);