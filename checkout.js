// =========================
// GET CART FROM LOCAL STORAGE
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =========================
// CALCULATE ORDER SUMMARY
// =========================

function updateCheckoutSummary() {

    let subtotal = 0;
    let discount = 0;

    cart.forEach(item => {

        let quantity = item.quantity || 1;

        subtotal += item.price * quantity;

        if (item.discount) {
            discount +=
                (item.price * quantity * item.discount) / 100;
        }

    });

    let total = subtotal - discount;


    // Display values

    document.getElementById("checkoutSubtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    document.getElementById("checkoutDiscount").textContent =
        "₹" + discount.toLocaleString("en-IN");

    document.getElementById("checkoutTotal").textContent =
        "₹" + total.toLocaleString("en-IN");
}


// =========================
// PLACE ORDER
// =========================

document.getElementById("checkoutForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        window.location.href = "products.html";

        return;
    }


    let name = document.getElementById("name").value;
    let payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;


// Calculate final total
let subtotal = 0;
let discount = 0;

cart.forEach(item => {

    let quantity = item.quantity || 1;

    subtotal += item.price * quantity;

    if (item.discount) {
        discount +=
            (item.price * quantity * item.discount) / 100;
    }

});

let total = subtotal - discount;


// Generate Order ID
let orderId =
    "SE" +
    Date.now().toString().slice(-8);


// =========================
// SAVE ORDER HISTORY
// =========================

let orderData = {

    orderId: orderId,

    name: name,

    payment: payment,

    total: total,

    date: new Date().toLocaleString("en-IN"),

    items: cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    )

};


// Get previous orders
let orders =
    JSON.parse(localStorage.getItem("orders")) || [];


// Add new order
orders.push(orderData);


// Save all orders
localStorage.setItem(
    "orders",
    JSON.stringify(orders)
);


// Also save latest order
localStorage.setItem(
    "lastOrder",
    JSON.stringify(orderData)
);

// Empty cart
localStorage.removeItem("cart");


// Go to success page
window.location.href = "order-success.html";

});


// =========================
// START
// =========================

updateCheckoutSummary();