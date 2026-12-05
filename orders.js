// =========================
// GET SAVED ORDERS
// =========================

let orders =
    JSON.parse(localStorage.getItem("orders")) || [];

const ordersContainer =
    document.getElementById("ordersContainer");


// =========================
// DISPLAY ORDERS
// =========================

function displayOrders() {

    ordersContainer.innerHTML = "";

    // No orders
    if (orders.length === 0) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>No Orders Yet 📦</h2>

                <p>
                    You haven't placed any orders yet.
                </p>

                <a
                    href="products.html"
                    class="shop-btn"
                >
                    Start Shopping →
                </a>

            </div>

        `;

        return;
    }


    // Display orders
    orders.forEach(order => {

        ordersContainer.innerHTML += `

            <div class="order-card">

                <div class="order-top">

                    <h2>
                        Order ID: ${order.orderId}
                    </h2>

                    <span class="order-status">
                        Order Placed
                    </span>

                </div>


                <div class="order-info">

                    <p>
                        <strong>Customer:</strong>
                        ${order.name}
                    </p>

                    <p>
                        <strong>Payment:</strong>
                        ${order.payment}
                    </p>

                    <p>
                        <strong>Date:</strong>
                        ${order.date}
                    </p>

                    <p>
                        <strong>Items:</strong>
                        ${order.items}
                    </p>

                </div>


                <div class="order-total">

                    <span>
                        Total Amount
                    </span>

                    <span>
                        ₹${order.total.toLocaleString("en-IN")}
                    </span>

                </div>

            </div>

        `;

    });

}


// =========================
// START
// =========================

displayOrders();