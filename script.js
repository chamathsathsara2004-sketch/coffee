// ===== EMAILJS INIT =====
// emailjs.init("YOUR_PUBLIC_KEY"); // 👈 Uncomment කරලා ඔයාගේ Public Key දාන්න

// ===== NAVBAR SCROLL EFFECT =====
const navbarMain = document.getElementById("navbar-main");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbarMain.classList.add("scrolled");
    } else {
        navbarMain.classList.remove("scrolled");
    }
});

// ===== SEARCH BOX =====
let search = document.querySelector('.search-box');
let navbar = document.querySelector('.navbar');

document.querySelector('#searchicon').onclick = () => {
    search.classList.toggle('active');
    navbar.classList.remove('active');
};

// ===== MOBILE MENU =====
document.querySelector('#menu-icon').onclick = () => {
    navbar.classList.toggle('active');
    search.classList.remove('active');
};

window.onscroll = () => {
    navbar.classList.remove('active');
    search.classList.remove('active');
};

// ===== CART =====
const carticon = document.querySelector('#cart-icon');
const cart = document.querySelector('.cart');
const cartclose = document.querySelector('#cart-close');
const cartOverlay = document.querySelector('.cart-overlay');

const openCart = () => {
    cart.classList.add("active");
    cartOverlay.classList.add("active");
};
const closeCart = () => {
    cart.classList.remove("active");
    cartOverlay.classList.remove("active");
};

carticon.addEventListener("click", openCart);
cartclose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ===== CART COUNT BADGE =====
let cartItemCount = 0;
const cartCountEl = document.getElementById("cart-count");

const updateCartCount = (count) => {
    cartItemCount = count;
    cartCountEl.textContent = count;
    cartCountEl.style.display = count > 0 ? "flex" : "none";
};
updateCartCount(0);

// ===== ADD TO CART =====
const addcartbuttons = document.querySelectorAll('.add-cart');
addcartbuttons.forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        const box = event.target.closest(".box");
        addtocart(box);
    });
});

const cartcontent = document.querySelector(".cart-content");

const addtocart = (box) => {
    const productimgsrc = box.querySelector("img").src;
    const producttitle = box.querySelector(".p-title").textContent;
    const productprice = box.querySelector(".price").textContent;

    // Duplicate check
    const cartitems = cartcontent.querySelectorAll(".cart-product-title");
    for (let item of cartitems) {
        if (item.textContent === producttitle) {
            alert("මේ item cart එකේ දැනටමත් තිබෙනවා!");
            openCart();
            return;
        }
    }

    const cartbox = document.createElement("div");
    cartbox.classList.add("cart-box");
    cartbox.innerHTML = `
        <img src="${productimgsrc}" class="cart-img">
        <div class="cart-detail">
            <h2 class="cart-product-title">${producttitle}</h2>
            <span class="cart-price">${productprice}</span>
            <div class="cart-quantity">
                <button class="decrement-btn">−</button>
                <span class="number">1</span>
                <button class="increment-btn">+</button>
            </div>
        </div>
        <i class="fa-regular fa-trash-can cart-remove"></i>
    `;

    cartcontent.appendChild(cartbox);
    updateCartCount(cartItemCount + 1);
    updatetotalprice();
    openCart();

    // Remove item
    cartbox.querySelector(".cart-remove").addEventListener("click", () => {
        cartbox.remove();
        updateCartCount(cartItemCount - 1);
        updatetotalprice();
    });

    // Quantity buttons
    cartbox.querySelector(".cart-quantity").addEventListener("click", (event) => {
        const numberElement = cartbox.querySelector(".number");
        const decrementBtn = cartbox.querySelector(".decrement-btn");
        let quantity = parseInt(numberElement.textContent);

        if (event.target.classList.contains("decrement-btn") && quantity > 1) {
            quantity--;
            decrementBtn.style.color = quantity === 1 ? "#ccc" : "inherit";
        } else if (event.target.classList.contains("increment-btn")) {
            quantity++;
            decrementBtn.style.color = "inherit";
        }

        numberElement.textContent = quantity;
        updatetotalprice();
    });
};

// ===== UPDATE TOTAL PRICE (BUG FIXED) =====
const updatetotalprice = () => {
    const totalpriceElement = document.querySelector(".total-price");
    const cartboxes = cartcontent.querySelectorAll(".cart-box");
    let total = 0;

    cartboxes.forEach(cartbox => {
        const priceelement = cartbox.querySelector(".cart-price");
        const quantityelement = cartbox.querySelector(".number");
        // FIX: extract digits only — removes "Rs." dot confusion
        const price = parseFloat(priceelement.textContent.match(/\d+/)[0]);
        const quantity = parseInt(quantityelement.textContent);
        total += price * quantity;
    });

    totalpriceElement.textContent = `Rs.${total.toLocaleString()}`;
};

// ===== ORDER POPUP =====
const orderOverlay = document.getElementById("order-overlay");
const orderPopup = document.getElementById("order-popup");
const successOverlay = document.getElementById("success-overlay");
const successPopup = document.getElementById("success-popup");

const openOrderPopup = () => {
    // Build order summary
    const summaryDiv = document.getElementById("order-summary");
    const cartboxes = cartcontent.querySelectorAll(".cart-box");
    let summaryHTML = "<h4>🛒 Order Summary</h4>";
    let total = 0;

    cartboxes.forEach(box => {
        const title = box.querySelector(".cart-product-title").textContent;
        const priceText = box.querySelector(".cart-price").textContent;
        const qty = parseInt(box.querySelector(".number").textContent);
        const price = parseFloat(priceText.match(/\d+/)[0]);
        const subtotal = price * qty;
        total += subtotal;
        summaryHTML += `
            <div class="summary-item">
                <span>${title} × ${qty}</span>
                <span>Rs.${subtotal.toLocaleString()}</span>
            </div>`;
    });
    summaryHTML += `<div class="summary-total"><span>Total</span><span>Rs.${total.toLocaleString()}</span></div>`;
    summaryDiv.innerHTML = summaryHTML;

    orderOverlay.classList.add("show");
    orderPopup.classList.add("show");
    closeCart();
};

const closeOrderPopup = () => {
    orderOverlay.classList.remove("show");
    orderPopup.classList.remove("show");
};

document.querySelector(".btn-buy").addEventListener("click", () => {
    const cartboxes = cartcontent.querySelectorAll(".cart-box");
    if (cartboxes.length === 0) {
        alert("Cart එක හිස්යි! පළමුව items add කරන්න. 🛒");
        return;
    }
    openOrderPopup();
});

document.getElementById("popup-close").addEventListener("click", closeOrderPopup);
orderOverlay.addEventListener("click", closeOrderPopup);

// ===== PLACE ORDER =====
document.getElementById("place-order").addEventListener("click", () => {
    const name    = document.getElementById("o-name").value.trim();
    const phone   = document.getElementById("o-phone").value.trim();
    const email   = document.getElementById("o-email").value.trim();
    const address = document.getElementById("o-address").value.trim();
    const city    = document.getElementById("o-city").value.trim();

    if (!name || !phone || !email || !address || !city) {
        alert("කරුණාකර සියලු fields පුරවන්න!");
        return;
    }

    // Collect order items
    let orderItems = "";
    let total = 0;
    cartcontent.querySelectorAll(".cart-box").forEach(box => {
        const title = box.querySelector(".cart-product-title").textContent;
        const priceText = box.querySelector(".cart-price").textContent;
        const qty = parseInt(box.querySelector(".number").textContent);
        const price = parseFloat(priceText.match(/\d+/)[0]);
        const subtotal = price * qty;
        total += subtotal;
        orderItems += `${title} x${qty} = Rs.${subtotal.toLocaleString()}\n`;
    });

    const templateParams = {
        from_name   : name,
        phone       : phone,
        email       : email,
        address     : address,
        city        : city,
        order_items : orderItems,
        total       : `Rs.${total.toLocaleString()}`,
        order_id    : "ORD-" + Date.now()
    };

    // ── EmailJS send ──
    // Uncomment below after adding your EmailJS credentials:
    /*
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams)
        .then(() => showSuccess(name))
        .catch((err) => alert("Error sending order: " + err.text));
    */

    // ── Demo mode (no EmailJS yet) ──
    showSuccess(name);

    console.log("Order Details:", templateParams); // Check browser console
});

const showSuccess = (name) => {
    document.getElementById("success-msg").textContent =
        `ස්තූතියි ${name}! ඔබේ order confirm කෙරිණා. අපි ඉක්මනින් deliver කරන්නෙමු! 🛵`;

    closeOrderPopup();
    successOverlay.classList.add("show");
    successPopup.classList.add("show");

    // Clear cart
    cartcontent.innerHTML = "";
    updateCartCount(0);
    updatetotalprice();

    // Clear form
    ["o-name","o-phone","o-email","o-address","o-city"].forEach(id => {
        document.getElementById(id).value = "";
    });
};

document.getElementById("success-close").addEventListener("click", () => {
    successOverlay.classList.remove("show");
    successPopup.classList.remove("show");
});
