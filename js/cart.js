
// AI-assisted (ChatGPT), checked by me.

// ======================================
// 1. SHOPPING CART
// ======================================

const cart = [];


// ======================================
// 2. ADD PRODUCT TO CART
// ======================================

function addToCart(product) {

    const existing = cart.find(
        item => item.id === product.id
    );

    if (existing) {

        existing.qty += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });

    }

    renderCart();

}


// ======================================
// 3. REMOVE PRODUCT FROM CART
// ======================================

function removeFromCart(id) {

    const index = cart.findIndex(
        item => item.id === id
    );

    if (index !== -1) {

        cart.splice(index, 1);

        renderCart();

    }

}


// ======================================
// 4. CALCULATE CART TOTAL
// ======================================

function getCartTotal() {

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        total += cart[i].price * cart[i].qty;

    }

    return total;

}


// ======================================
// 5. UPDATE CART DISPLAY
// ======================================

function renderCart() {

    const countElement =
        document.getElementById("cart-count");

    const totalElement =
        document.getElementById("cart-total");

    // Calculate total quantity of products.
    const totalItems = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    // Update number of items.
    countElement.textContent = totalItems;

    // Update total price.
    totalElement.textContent =
        getCartTotal().toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

}


// ======================================
// 6. INITIAL CART DISPLAY
// ======================================

renderCart();
