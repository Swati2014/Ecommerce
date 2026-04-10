console.log("Cart JS loaded");  // debug

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  let container = document.getElementById("cartItems");
  let total = 0;

  // DEBUG
  console.log("Cart Data:", cart);

  container.innerHTML = "";

 if (cart.length === 0) {
   container.innerHTML = "<h3>Your cart is empty</h3>";
   document.getElementById("total").innerText =
     "Total: " + "\u20B9" + total;  // ✅ FIX
   return;
 }

  cart.forEach(item => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div>
        <h3>${item.title}</h3>
        <p>Price: ${"\u20B9"}${item.price}</p>
        <p>Qty: ${item.qty}</p>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText =
    "Total: " + "\u20B9" + total;
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();