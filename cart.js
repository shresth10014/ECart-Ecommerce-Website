// =========================
// GET CART FROM LOCAL STORAGE
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cartContainer");


// =========================
// DISPLAY CART
// =========================

function displayCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some products to your cart.</p>

                <a href="products.html" class="shop-btn">
                    Continue Shopping
                </a>
            </div>
        `;

        return;
    }


    cart.forEach((product, index) => {

        cartContainer.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p class="cart-price">
                        ₹${product.price.toLocaleString()}
                    </p>

                    <div class="quantity">

                        <button onclick="decreaseQuantity(${index})">
                            −
                        </button>

                        <span>
                            ${product.quantity || 1}
                        </span>

                        <button onclick="increaseQuantity(${index})">
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})"
                >
                    Remove
                </button>

            </div>

        `;

    });

}


// =========================
// INCREASE QUANTITY
// =========================

function increaseQuantity(index) {

    if (!cart[index].quantity) {
        cart[index].quantity = 1;
    }

    cart[index].quantity++;

    saveCart();

}


// =========================
// DECREASE QUANTITY
// =========================

function decreaseQuantity(index) {

    if (!cart[index].quantity) {
        cart[index].quantity = 1;
    }

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    }

    saveCart();

}


// =========================
// REMOVE PRODUCT
// =========================

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

}


// =========================
// SAVE CART
// =========================
function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
    updateCartSummary();

}


// =========================
// START
// =========================

displayCart();
updateCartSummary();

function updateCartSummary() {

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

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    document.getElementById("discount").textContent =
        "₹" + discount.toLocaleString("en-IN");

    document.getElementById("total").textContent =
        "₹" + total.toLocaleString("en-IN");
}