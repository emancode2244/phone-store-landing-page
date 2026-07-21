// ================== CART ==================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// عداد السلة (يحسب الكمية مش عدد المنتجات)
function updateCartCount() {

    let counter = document.getElementById("cart-count");

    if (counter) {
        let total = 0;

        cart.forEach(item => {
            total += item.quantity || 1;
        });

        counter.innerText = total;
    }
}

updateCartCount();


// ================== RATINGS ==================
function getRatings() {
    return JSON.parse(localStorage.getItem("ratings")) || {};
}

function setRating(id, value) {
    let ratings = getRatings();
    ratings[id] = value;
    localStorage.setItem("ratings", JSON.stringify(ratings));
}

function renderStars(phone, rating) {

    let stars = phone.querySelectorAll(".star");

    stars.forEach(star => {

        let val = Number(star.dataset.value);

        if (val <= rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}


// ================== CLICK EVENTS ==================
document.addEventListener("click", function (e) {


    // ⭐ ADD TO CART
    if (e.target.classList.contains("add-to-cart")) {

        let btn = e.target;

        let product = {
            id: Number(btn.parentElement.dataset.id),
            name: btn.dataset.name,
            price: Number(btn.dataset.price),
            img: btn.dataset.img,
            quantity: 1
        };

        let existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("تمت الإضافة 🛒");
    }


    // ⭐ RATING SYSTEM
    if (e.target.classList.contains("star")) {

        let star = e.target;
        let value = Number(star.dataset.value);

        let phone = star.closest(".phone");
        let id = phone.dataset.id;

        setRating(id, value);
        renderStars(phone, value);
    }

});


// ================== INIT RATING ON LOAD ==================
document.addEventListener("DOMContentLoaded", function () {

    let ratings = getRatings();

    document.querySelectorAll(".phone").forEach(phone => {

        let id = phone.dataset.id;

        if (ratings[id]) {
            renderStars(phone, ratings[id]);
        }
    });

});


// ================== SEARCH ==================
function searchPhones() {

    let input = document.getElementById("search").value.toLowerCase();
    let phones = document.querySelectorAll(".phone");

    phones.forEach(phone => {

        let name = phone.querySelector("h4").innerText.toLowerCase();

        phone.style.display = name.includes(input) ? "flex" : "none";
    });
}