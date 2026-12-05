const products = [
    {
        id: 1,
        name: "iPhone 15",
        category: "Electronics",
        price: 74999,
        oldPrice: 84999,
        rating: 4.8,
        reviews: 245,
        discount: 12,
        delivery: "Free Delivery",
        image: "images/products/iphone.jpg"
    },
    {
        id: 2,
        name: "Dell XPS Laptop",
        category: "Electronics",
        price: 59999,
        oldPrice: 69999,
        rating: 4.7,
        reviews: 198,
        discount: 15,
        delivery: "Free Delivery",
        image: "images/products/laptop.jpg"
    },
    {
        id: 3,
        name: "Sony Headphones",
        category: "Electronics",
        price: 2499,
        oldPrice: 3499,
        rating: 4.6,
        reviews: 320,
        discount: 28,
        delivery: "Free Delivery",
        image: "images/products/headphones.jpg"
    },
    {
        id: 4,
        name: "Nike Running Shoes",
        category: "Fashion",
        price: 3999,
        oldPrice: 4999,
        rating: 4.5,
        reviews: 175,
        discount: 20,
        delivery: "Free Delivery",
        image: "images/products/shoes.jpg"
    },
    {
        id: 5,
        name: "Apple Smart Watch",
        category: "Accessories",
        price: 4999,
        oldPrice: 6499,
        rating: 4.7,
        reviews: 210,
        discount: 23,
        delivery: "Free Delivery",
        image: "images/products/smartwatch.jpg"
    },
    {
        id: 6,
        name: "Travel Backpack",
        category: "Accessories",
        price: 1999,
        oldPrice: 2599,
        rating: 4.4,
        reviews: 130,
        discount: 25,
        delivery: "Free Delivery",
        image: "images/products/backpack.jpg"
    },
    {
        id: 7,
        name: "Canon DSLR Camera",
        category: "Electronics",
        price: 45999,
        oldPrice: 52999,
        rating: 4.9,
        reviews: 420,
        discount: 13,
        delivery: "Free Delivery",
        image: "images/products/camera.jpg"
    },
    {
        id: 8,
        name: "Gaming Keyboard",
        category: "Electronics",
        price: 2499,
        oldPrice: 3299,
        rating: 4.6,
        reviews: 188,
        discount: 24,
        delivery: "Free Delivery",
        image: "images/products/keyboard.jpg"
    },
    {
        id: 9,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 999,
        oldPrice: 1499,
        rating: 4.5,
        reviews: 210,
        discount: 33,
        delivery: "Free Delivery",
        image: "images/products/mouse.jpg"
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        category: "Accessories",
        price: 2999,
        oldPrice: 3999,
        rating: 4.7,
        reviews: 265,
        discount: 25,
        delivery: "Free Delivery",
        image: "images/products/speaker.jpg"
    },
    {
        id: 11,
        name: "Steel Water Bottle",
        category: "Accessories",
        price: 499,
        oldPrice: 699,
        rating: 4.4,
        reviews: 145,
        discount: 29,
        delivery: "Free Delivery",
        image: "images/products/bottle.jpg"
    },
    {
        id: 12,
        name: "White T-Shirt",
        category: "Fashion",
        price: 799,
        oldPrice: 999,
        rating: 4.3,
        reviews: 178,
        discount: 20,
        delivery: "Free Delivery",
        image: "images/products/tshirt.jpg"
    }
];


const productsContainer = document.getElementById("productsContainer");


// =========================
// DISPLAY PRODUCTS
// =========================

function displayProducts(productArray) {

    productsContainer.innerHTML = "";

    productArray.forEach(product => {

        productsContainer.innerHTML += `

            <div class="product-card">

                <div class="discount-badge">
                    ${product.discount}% OFF
                </div>

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <div class="rating">
                    ⭐ ${product.rating} (${product.reviews})
                </div>

                <div class="price">

                    <span class="new-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>

                </div>

                <p class="delivery">
                    🚚 ${product.delivery}
                </p>

                <button
                    class="cart-btn"
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>

            </div>

        `;
    });
}


// =========================
// ADD TO CART
// =========================

function addToCart(productId) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(
        product => product.id === productId
    );

    if (!product) {
        return;
    }

    // Check whether product already exists
    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        // Increase quantity
        existingProduct.quantity =
            (existingProduct.quantity || 1) + 1;

    } else {

        // Add new product
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert(product.name + " added to cart 🛒");
}


// =========================
// UPDATE CART COUNT
// =========================

function updateCartCount() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {

        // Total quantity of all products
        const totalQuantity = cart.reduce(
            (total, item) =>
                total + (item.quantity || 1),
            0
        );

        cartCount.textContent = totalQuantity;
    }
}


// =========================
// SEARCH
// =========================

const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            const searchText =
                searchInput.value.toLowerCase();

            const filteredProducts =
                products.filter(product =>
                    product.name
                        .toLowerCase()
                        .includes(searchText)
                );

            displayProducts(filteredProducts);
        }
    );
}


// =========================
// CATEGORY FILTER
// =========================

const categoryButtons =
    document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selectedCategory =
                button.textContent.trim();

            if (selectedCategory === "All") {

                displayProducts(products);

            } else {

                const filteredProducts =
                    products.filter(product =>
                        product.category === selectedCategory
                    );

                displayProducts(filteredProducts);
            }
        }
    );
});


// =========================
// START
// =========================

fetch("http://localhost:5000/api/products")
    .then(response => response.json())
    .then(data => {

        // Replace frontend products with backend products
        products.length = 0;
        products.push(...data);

        displayProducts(products);
        updateCartCount();
    })
    .catch(error => {
        console.error("Error fetching products:", error);

        // If backend is unavailable,
        // show the existing frontend products
        displayProducts(products);
        updateCartCount();
    });