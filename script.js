let currentPage = 1;
let itemsPerPage = 4;
let products = [];

// FETCH PRODUCTS
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
  });

// DISPLAY PRODUCTS
function displayProducts(data) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginatedItems = data.slice(start, end);

  paginatedItems.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.title}</h3>
        <p>₹${p.price}</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>
          Add to Cart
        </button>
      </div>
    `;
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

    // ⭐ Highlight current page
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

  let result = [...products]; // avoid modifying original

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

  // ⭐ IMPORTANT: reset page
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