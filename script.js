import { fetchProducts } from './api.js';

let currentPage = 1;
let itemsPerPage = 4;
let products = [];


// ================= SPINNER =================

function showSpinner(show) {

    document.getElementById("spinner").style.display =
        show ? "block" : "none";
}


// ================= ERROR =================

function showError(msg) {

    const el = document.getElementById("error-msg");

    el.textContent = msg;

    el.style.display = "block";
}


function hideError() {

    document.getElementById("error-msg").style.display = "none";
}


// ================= LOAD PRODUCTS =================

async function loadProducts() {

    showSpinner(true);

    hideError();

    try {

        products = await fetchProducts();

        displayProducts(products);

    } catch (err) {

        console.error("Error loading products:", err);

        showError(
            "Unable to load products. Please try again."
        );

    } finally {

        showSpinner(false);

    }
}


document.addEventListener(
    "DOMContentLoaded",
    loadProducts
);


// ================= DISPLAY PRODUCTS =================

function displayProducts(data) {

    let container =
        document.getElementById("products");

    container.innerHTML = "";


    let start =
        (currentPage - 1) * itemsPerPage;

    let end =
        start + itemsPerPage;


    let paginatedItems =
        data.slice(start, end);


    paginatedItems.forEach(product => {

        let card =
            document.createElement("div");

        card.className = "card";


        // ================= IMAGE =================

        let img =
            document.createElement("img");

        img.src =
            product.image ||
            "https://via.placeholder.com/200?text=Product";


        img.alt =
            product.title;


        // ================= TITLE =================

        let title =
            document.createElement("h3");

        title.textContent =
            product.title;


        // ================= PRICE =================

        let price =
            document.createElement("p");

        price.textContent =
            "₹" + product.price;


        // ================= ADD TO CART =================

        let cartBtn =
            document.createElement("button");

        cartBtn.textContent =
            "Add to Cart";


        cartBtn.addEventListener(
            "click",
            () => {

                addToCart(product);

            }
        );


        // ================= WISHLIST BUTTON =================

        let wishlistBtn =
            document.createElement("button");

        wishlistBtn.textContent =
            "❤️ Wishlist";


        wishlistBtn.className =
            "wishlist-btn";


        wishlistBtn.addEventListener(
            "click",
            () => {

                addToWishlist(product);

            }
        );


        // ================= ADD ELEMENTS =================

        card.appendChild(img);

        card.appendChild(title);

        card.appendChild(price);

        card.appendChild(cartBtn);

        card.appendChild(wishlistBtn);


        container.appendChild(card);

    });


    setupPagination(data);

}


// ================= PAGINATION =================

function setupPagination(data) {

    let pagination =
        document.getElementById("pagination");

    pagination.innerHTML = "";


    let pageCount =
        Math.ceil(
            data.length / itemsPerPage
        );


    for (
        let i = 1;
        i <= pageCount;
        i++
    ) {

        let btn =
            document.createElement("button");


        btn.innerText = i;


        if (i === currentPage) {

            btn.style.background = "blue";

            btn.style.color = "white";

        }


        btn.addEventListener(
            "click",
            () => {

                currentPage = i;

                displayProducts(data);

            }
        );


        pagination.appendChild(btn);

    }

}


// ================= SEARCH =================

function applyFilters() {

    let search =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    let result =
        [...products];


    if (search) {

        result =
            result.filter(product =>
                product.title
                    .toLowerCase()
                    .includes(search)
            );

    }


    currentPage = 1;

    displayProducts(result);

}


document
    .getElementById("search")
    .addEventListener(
        "input",
        applyFilters
    );


// ================= ADD TO CART =================

function addToCart(product) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    let existing =
        cart.find(
            item =>
                item.id === product.id
        );


    if (existing) {

        existing.qty += 1;

    } else {

        cart.push({

            ...product,

            qty: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert("Added to cart ✅");

}


// ================= ADD TO WISHLIST =================

function addToWishlist(product) {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];


    // Check if product already exists

    let existing =
        wishlist.find(
            item =>
                item.id === product.id
        );


    if (existing) {

        alert(
            "Product is already in your wishlist ❤️"
        );

        return;

    }


    // Add product

    wishlist.push(product);


    // Save to localStorage

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    alert(
        "Product added to wishlist ❤️"
    );

}