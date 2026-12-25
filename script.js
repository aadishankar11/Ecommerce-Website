// ==========================
// DARK MODE
// ==========================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

// ==========================
// SHOPPING CART
// ==========================

let cart = [];
let total = 0;

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.parentElement;

        const name = card.querySelector("h3").innerText;

        const price = parseInt(
            card.querySelector(".price").innerText
                .replace("₹", "")
                .replace(",", "")
        );

        cart.push({
            name,
            price
        });

        updateCart();

        showToast();

    });

});

// ==========================
// UPDATE CART
// ==========================

function updateCart() {

    cartItems.innerHTML = "";

    total = 0;

    cart.forEach(item => {

        total += item.price;

        const p = document.createElement("p");

        p.innerHTML = `
            ${item.name}
            - ₹${item.price}
        `;

        cartItems.appendChild(p);

    });

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    totalPrice.innerText = total;

    cartCount.innerText = cart.length;

}

// ==========================
// TOAST MESSAGE
// ==========================

function showToast() {

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

// ==========================
// PRODUCT FILTER
// ==========================

const tabs = document.querySelectorAll(".tab");

const cards = document.querySelectorAll(".product-card");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => btn.classList.remove("active"));

        tab.classList.add("active");

        const category = tab.dataset.tab;

        cards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// ==========================
// CART TOGGLE
// ==========================

const cartBox = document.getElementById("cart");

const cartBtn = document.getElementById("cart-btn");

cartBox.style.display = "none";

cartBtn.addEventListener("click", () => {

    if (cartBox.style.display === "none") {

        cartBox.style.display = "block";

        cartBox.scrollIntoView({
            behavior: "smooth"
        });

    } else {

        cartBox.style.display = "none";

    }

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==========================
// INITIALIZE
// ==========================

updateCart();