import { fetchProducts, deleteProduct, addProduct } from './api.js';

let currentPage = 1;
let itemsPerPage = 4;
let products = [];

// 🔄 SPINNER FUNCTIONS
function showSpinner(show) {
  document.getElementById("spinner").style.display = show ? "block" : "none";
}

// ❌ ERROR FUNCTIONS
function showError(msg) {
  const el = document.getElementById("error-msg");
  el.textContent = msg;
  el.style.display = "block";
}

function hideError() {
  document.getElementById("error-msg").style.display = "none";
}

// LOAD PRODUCTS
async function loadProducts() {
  showSpinner(true);
  hideError();

  try {
    products = await fetchProducts();
    displayProducts(products);
  } catch (err) {
    console.error("Error loading products:", err);
    showError("Unable to load products. Please try again.");
  } finally {
    showSpinner(false);
  }
}

document.addEventListener("DOMContentLoaded", loadProducts);

// DISPLAY PRODUCTS
function displayProducts(data) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginatedItems = data.slice(start, end);

  paginatedItems.forEach(p => {
    let card = document.createElement("div");
    card.className = "card";

    let img = document.createElement("img");
    img.src = p.image || "https://via.placeholder.com/200?text=Product";

    let title = document.createElement("h3");
    title.textContent = p.title;

    let price = document.createElement("p");
    price.textContent = "₹" + p.price;

    // ADD TO CART
    let btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => {
      addToCart(p);
    });

    // DELETE
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";

    deleteBtn.addEventListener("click", async () => {
      if (!confirm("Delete this product?")) return;

      try {
        await deleteProduct(p.id);
      } catch (err) {
        console.warn("API delete failed, removing from UI anyway");
      }

      products = products.filter(item => item.id !== p.id);
      displayProducts(products);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(btn);
    card.appendChild(deleteBtn);

    container.appendChild(card);
  });

  setupPagination(data);
}

// PAGINATION
function setupPagination(data) {
  let pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  let pageCount = Math.ceil(data.length / itemsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    let btn = document.createElement("button");
    btn.innerText = i;

    if (i === currentPage) {
      btn.style.background = "blue";
      btn.style.color = "white";
    }

    btn.addEventListener("click", () => {
      currentPage = i;
      displayProducts(data);
    });

    pagination.appendChild(btn);
  }
}

// FILTER + SEARCH + SORT
function applyFilters() {
  let search = document.getElementById("search").value.toLowerCase();
  let category = document.getElementById("category").value;
  let sort = document.getElementById("sort").value;

  let result = [...products];

  if (search) {
    result = result.filter(p =>
      p.title.toLowerCase().includes(search)
    );
  }

  if (category !== "all") {
    result = result.filter(p => p.category === category);
  }

  if (sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  }

  currentPage = 1;
  displayProducts(result);
}

// EVENTS
document.getElementById("search").addEventListener("input", applyFilters);
document.getElementById("category").addEventListener("change", applyFilters);
document.getElementById("sort").addEventListener("change", applyFilters);

// ADD TO CART
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart ✅");
}

// ADD PRODUCT (POST)
document.getElementById("add-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const newProduct = {
    title: document.getElementById("title").value,
    price: parseFloat(document.getElementById("price").value),
    category: document.getElementById("category-input").value,
    image: "https://via.placeholder.com/200?text=Product"
  };

  try {
    await addProduct(newProduct);

    const productToAdd = {
      id: Date.now(),
      ...newProduct
    };

    products.unshift(productToAdd);

    currentPage = 1;
    displayProducts(products);

    e.target.reset();

    alert("Product added successfully ✅");

  } catch (err) {
    alert("Failed to add product");
  }
});