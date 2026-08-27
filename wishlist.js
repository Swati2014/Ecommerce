console.log("Wishlist JS loaded");


// ================= GET WISHLIST =================

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];


// ================= DISPLAY WISHLIST =================

function displayWishlist() {

    let container =
        document.getElementById("wishlistItems");


    container.innerHTML = "";


    console.log("Wishlist Data:", wishlist);



    // ================= EMPTY WISHLIST =================

    if (wishlist.length === 0) {

        container.innerHTML = `

            <div class="empty-wishlist">

                <h2>
                    Your Wishlist is Empty ❤️
                </h2>

                <p>
                    Add products you love to your wishlist.
                </p>

                <a
                    href="index.html"
                    class="wishlist-shop-btn"
                >
                    Start Shopping
                </a>

            </div>

        `;

        return;
    }



    // ================= DISPLAY PRODUCTS =================

    wishlist.forEach(product => {


        let card =
            document.createElement("div");

        card.className =
            "wishlist-card";



        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.title}"
                class="wishlist-image"
            >


            <div class="wishlist-details">

                <h3>
                    ${product.title}
                </h3>


                <p class="wishlist-price">

                    Price:
                    &#8377;${product.price}

                </p>


                <button
                    class="remove-wishlist-btn"
                    onclick="removeFromWishlist(${product.id})"
                >

                    Remove ❤️

                </button>

            </div>

        `;


        container.appendChild(card);

    });

}



// ================= REMOVE FROM WISHLIST =================

function removeFromWishlist(id) {


    wishlist =
        wishlist.filter(
            product => product.id !== id
        );


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    displayWishlist();

}


// ================= LOAD WISHLIST =================

displayWishlist();