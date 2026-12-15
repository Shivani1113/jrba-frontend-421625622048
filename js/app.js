
// AI-assisted (ChatGPT), checked by me.

// ======================================
// 1. GLOBAL VARIABLES
// ======================================

let products = [];
let selectedCategory = "All";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");


// ======================================
// 2. FORMAT PRICE
// ======================================

function formatPrice(price) {

    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

}


// ======================================
// 3. CREATE PRODUCT FALLBACK IMAGE
// ======================================

function createFallbackImage(product) {

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="300"
             height="200"
             viewBox="0 0 300 200">

            <rect width="300" height="200"
                  fill="#FFF8E1"/>

            <circle cx="150" cy="75" r="45"
                    fill="#2E7D32"
                    opacity="0.12"/>

            <path d="M150 105
                     C105 80 120 40 150 35
                     C180 40 195 80 150 105Z"
                  fill="#2E7D32"/>

            <path d="M150 105
                     C145 80 150 55 150 35"
                  stroke="#FFFFFF"
                  stroke-width="3"
                  fill="none"/>

            <text x="150"
                  y="145"
                  text-anchor="middle"
                  font-size="18"
                  font-family="Arial"
                  font-weight="bold"
                  fill="#1B5E20">
                ${product.id}
            </text>

            <text x="150"
                  y="172"
                  text-anchor="middle"
                  font-size="14"
                  font-family="Arial"
                  fill="#1B1B1B">
                Organic Product
            </text>

        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);

}


// ======================================
// 4. LOAD PRODUCTS FROM JSON
// ======================================

async function loadProducts() {

    statusMessage.textContent = "Loading products...";

    try {

        const response = await fetch("data/products.json");

        if (!response.ok) {

            throw new Error("Unable to load products.");

        }

        products = await response.json();

        if (!Array.isArray(products)) {

            throw new Error("Invalid product data.");

        }

        statusMessage.textContent = "";

        displayProducts();

    } catch (error) {

        console.error("Product loading error:", error);

        statusMessage.textContent =
            "Sorry, products could not be loaded. Please refresh.";

    }

}


// ======================================
// 5. DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    // Search and category filtering.
    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    // Clear previous products.
    productGrid.innerHTML = "";

    // Update result count.
    resultCount.textContent =
        `Showing ${filteredProducts.length} of ${products.length} products`;

    // No results message.
    if (filteredProducts.length === 0) {

        productGrid.textContent =
            "No products match your search.";

        return;

    }

    // Create product cards.
    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";


        // PRODUCT IMAGE

        const image = document.createElement("img");

        image.src = createFallbackImage(product);

        image.alt = product.name;

        image.width = 300;

        image.height = 200;

        image.loading = "lazy";


        // PRODUCT NAME

        const name = document.createElement("h3");

        name.textContent = product.name;


        // PRODUCT CATEGORY

        const category = document.createElement("p");

        category.textContent = product.category;


        // PRODUCT PRICE

        const price = document.createElement("p");

        price.textContent = formatPrice(product.price);


        // STOCK STATUS

        const stock = document.createElement("p");

        stock.textContent = product.inStock
            ? "In Stock"
            : "Out of Stock";


        // ADD TO CART BUTTON

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = "Add to Cart";

        button.disabled = !product.inStock;

        if (product.inStock) {

            button.addEventListener("click", function () {

                addToCart(product);

            });

        }


        // APPEND ELEMENTS TO PRODUCT CARD

        card.append(
            image,
            name,
            category,
            price,
            stock,
            button
        );

        productGrid.appendChild(card);

    });

}


// ======================================
// 6. SEARCH FUNCTIONALITY
// ======================================

searchInput.addEventListener("input", function () {

    displayProducts();

});


// ======================================
// 7. CATEGORY FILTER FUNCTIONALITY
// ======================================

filterButtons.addEventListener("click", function (event) {

    if (event.target.tagName !== "BUTTON") {

        return;

    }

    selectedCategory =
        event.target.textContent.trim();

    const buttons =
        filterButtons.querySelectorAll("button");

    buttons.forEach(button => {

        const isSelected =
            button.textContent.trim() === selectedCategory;

        button.setAttribute(
            "aria-pressed",
            isSelected ? "true" : "false"
        );

    });

    displayProducts();

});


// ======================================
// 8. START APPLICATION
// ======================================

loadProducts();
