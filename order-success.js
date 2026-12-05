// Get order information
let order = JSON.parse(localStorage.getItem("lastOrder"));

if (!order) {

    window.location.href = "products.html";

} else {

    document.getElementById("orderId").textContent =
        order.orderId;

    document.getElementById("customerName").textContent =
        order.name;

    document.getElementById("paymentMethod").textContent =
        order.payment;

    document.getElementById("orderTotal").textContent =
        "₹" + order.total.toLocaleString("en-IN");
}