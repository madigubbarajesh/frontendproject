
const cartSection = document.querySelector(".cart-section");
const cartPopup = document.getElementById("cartPopup");
const cartItemsList = document.getElementById("cartItemsList");
const closeCart = document.getElementById("closeCart");
const clearCartBtn = document.getElementById("clearCart"); 
const cartDisplay = document.getElementById("cartCount");


let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
let cartCount = cartItems.length;
cartDisplay.innerText = cartCount;


function updateCartCount() {
    cartCount = cartItems.length;
    cartDisplay.innerText = cartCount;
    localStorage.setItem("cartCount", cartCount);
}


function updateCart(amount = 1, item = null) {
    if (item) {
        cartItems.push(item);
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
    updateCartCount();
}


const addToCartButtons = document.querySelectorAll(".cartbutton");
addToCartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".productcard");
        const title = card.querySelector("h3").innerText;
        const price = card.querySelector("h4").innerText;
        const img = card.querySelector("img").src;

        updateCart(1, { title, price, img });

        const prev = btn.innerText;
        btn.innerText = "Added ✓";
        btn.disabled = true;
        setTimeout(() => {
            btn.innerText = prev;
            btn.disabled = false;
        }, 900);
    });
});


cartSection.addEventListener("click", () => {
    renderCartItems();
    cartPopup.style.display = "flex";
});


closeCart.addEventListener("click", () => {
    cartPopup.style.display = "none";
});


clearCartBtn.addEventListener("click", () => {
    cartItems = [];
    updateCartCount();
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
});


function renderCartItems() {
    cartItemsList.innerHTML = "";
    if (cartItems.length === 0) {
        cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
    } else {
        cartItems.forEach((item, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <img src="${item.img}" alt="">
                <div>
                    <strong>${item.title}</strong><br>
                    <span>${item.price}</span>
                </div>
                <button class="deleteItem" style="margin-left:auto; padding:2px 5px;">Delete</button>
            `;
            cartItemsList.appendChild(li);

            
            li.querySelector(".deleteItem").addEventListener("click", () => {
                cartItems.splice(index, 1);
                updateCartCount();
                localStorage.setItem("cartItems", JSON.stringify(cartItems));
                li.remove();

                if (cartItems.length === 0) {
                    cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
                }
            });
        });
    }
}

const searchBar = document.getElementById("searchBar");
const productCards = document.querySelectorAll(".productcard");

searchBar.addEventListener("input", () => {
    const searchText = searchBar.value.toLowerCase();

    productCards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(searchText)) {
            card.style.display = "block";  
        } else {
            card.style.display = "none";   
        }
    });
});

