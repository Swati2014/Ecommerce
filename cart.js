console.log("Cart JS loaded");


let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ================= DISPLAY CART =================

function displayCart() {

    let container = document.getElementById("cartItems");

    let total = 0;

    console.log("Cart Data:", cart);


    container.innerHTML = "";


    // ================= EMPTY CART =================

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">

                <h3>Your cart is empty 🛒</h3>

                <p>Add some products to your cart.</p>

            </div>
        `;

        document.getElementById("total").innerHTML =
            "Total: &#8377;0.00";

        return;
    }


    // ================= CART PRODUCTS =================

    cart.forEach(item => {

        total += item.price * item.qty;


        container.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    class="cart-item-image"
                >


                <div class="cart-item-details">

                    <h3>
                        ${item.title}
                    </h3>


                    <p>
                        Price: &#8377;${item.price}
                    </p>


                    <p>
                        Qty: ${item.qty}
                    </p>


                    <button
                        class="remove-btn"
                        onclick="removeItem(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    // ================= TOTAL =================

    document.getElementById("total").innerHTML =
        "Total: &#8377;" + total.toFixed(2);

}


// ================= REMOVE PRODUCT =================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

}


// ================= LOAD CART =================

displayCart();