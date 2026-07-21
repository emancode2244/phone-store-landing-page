let phones = [
    { id: 1, name: "iPhone 14 Pro", price: 35000, img: "img/img1.png", desc: "هاتف قوي بكاميرا احترافية" },
    { id: 2, name: "iPhone 13 Pro", price: 30000, img: "img/img2.png", desc: "أداء ممتاز وشاشة قوية" },
    { id: 3, name: "iPhone 12", price: 20000, img: "img/img3.png", desc: "هاتف مناسب للاستخدام اليومي" },
    { id: 4, name: "iPhone 11", price: 25000, img: "img/iphone5.png", desc: "بطارية جيدة وأداء ثابت" },
    { id: 5, name: "iPhone XR", price: 22000, img: "img/iphone6.png", desc: "تصميم جميل وأداء قوي" },
    { id: 6, name: "iPhone XS", price: 26000, img: "img/iphone7.png", desc: "كاميرا ممتازة" },

    { id: 7, name: "Oppo A95", price: 15000, img: "img/oppo1.png", desc: "بطارية قوية وسعر مناسب" },
    { id: 8, name: "Oppo A54", price: 12000, img: "img/oppo2.png", desc: "هاتف اقتصادي عملي" },
    { id: 9, name: "Oppo Reno 6", price: 18000, img: "img/oppo3.png", desc: "تصميم أنيق" },
    { id: 10, name: "Oppo Reno 7", price: 20000, img: "img/oppo4.png", desc: "كاميرا قوية" },
    { id: 11, name: "Oppo A16", price: 11000, img: "img/oppo5.png", desc: "سعر مناسب جدًا" },
    { id: 12, name: "Oppo A31", price: 13000, img: "img/oppo6.png", desc: "مناسب للاستخدام اليومي" },
    { id: 13, name: "Oppo A17", price: 14000, img: "img/oppo7.png", desc: "بطارية ممتازة" },

    { id: 14, name: "Samsung S21", price: 40000, img: "img/sumsung1.png", desc: "فلاجشيب قوي جدًا" },
    { id: 15, name: "Samsung S20", price: 35000, img: "img/sumsung2.png", desc: "أداء ممتاز" },
    { id: 16, name: "Samsung Note 20", price: 42000, img: "img/sumsung3.png", desc: "قلم S Pen مميز" },

    { id: 17, name: "Xiaomi Poco X3", price: 18000, img: "img/Xiaomi--Poco-X3.jpg", desc: "أداء قوي للألعاب" },
    { id: 18, name: "Xiaomi Redmi Note 9S", price: 16000, img: "img/Xiaomi--Redmi-Note-9S.jpg", desc: "بطارية قوية" },

    { id: 19, name: "Smart Phone 1", price: 15000, img: "img/smart phone.png", desc: "هاتف عملي" },
    { id: 20, name: "Smart Phone 2", price: 14000, img: "img/smart phone2.png", desc: "خفيف وسهل الاستخدام" },
    { id: 21, name: "Smart Phone 3", price: 16000, img: "img/smart phone3.png", desc: "شاشة جيدة" },
    { id: 22, name: "Smart Phone 4", price: 12000, img: "img/smart phone4.png", desc: "اقتصادي" },
    { id: 23, name: "Smart Phone 5", price: 15000, img: "img/smart phone5.png", desc: "مناسب للدراسة" },
    { id: 24, name: "Smart Phone 6", price: 15000, img: "img/smart phone6.png", desc: "كاميرا جيدة" },
    { id: 25, name: "Smart Phone 7", price: 11000, img: "img/smart phone7.png", desc: "أرخص اختيار" },

    { id: 26, name: "Samsung Galaxy A1", price: 15000, img: "img/Samsung-Galaxy-A1.jpg", desc: "هاتف سامسونج اقتصادي" },

    { id: 27, name: "Huawei P30", price: 25000, img: "img/huawei1.png", desc: "كاميرا قوية" },
    { id: 28, name: "Huawei P40", price: 26000, img: "img/huawei2.png", desc: "أداء ممتاز" },
    { id: 29, name: "Huawei Nova 7", price: 28000, img: "img/huawei3.png", desc: "تصميم جميل" },
    { id: 30, name: "Huawei Nova 8", price: 29000, img: "img/huawei4.png", desc: "شاشة قوية" },
    { id: 31, name: "Huawei Y9", price: 20000, img: "img/huawei5.png", desc: "سعر مناسب" },
    { id: 32, name: "Huawei Y7", price: 18000, img: "img/huawei6.png", desc: "هاتف عملي" },
    { id: 33, name: "Huawei Mate 20", price: 30000, img: "img/huawei7.png", desc: "فلاجشيب قديم قوي" },
    { id: 34, name: "Huawei Mate 30", price: 33000, img: "img/huawei8.png", desc: "كاميرا احترافية" },
    { id: 35, name: "Huawei Mate 40", price: 35000, img: "img/huawei9.png", desc: "أداء قوي جدًا" },
    { id: 36, name: "Huawei P50", price: 33000, img: "img/huawei10.png", desc: "أحدث تصميم" }
];

localStorage.setItem("phones", JSON.stringify(phones));

let container = document.getElementById("all-phones");


// ================== جلب التقييم ==================
function getRating(id){

    let ratings = JSON.parse(localStorage.getItem("ratings")) || {};

    return ratings[id] || 0;
}


// ================== عرض المنتجات ==================
phones.forEach(phone => {

    let rating = getRating(phone.id);

    let starsHTML = "";

    for(let i = 1; i <= 5; i++){

        starsHTML += `
            <span class="star ${i <= rating ? "active" : ""}" 
                  data-value="${i}">
                  ★
            </span>
        `;
    }

    container.innerHTML += `
        <div class="phone" data-id="${phone.id}">

            <img src="${phone.img}" alt="">

            <h4>${phone.name}</h4>

            <p class="price">${phone.price} جنيه</p>

            <div class="rating">
                ${starsHTML}
            </div>

            <button class="add-to-cart">
                اضف للسلة
            </button>

        </div>
    `;
});


// ================== فتح التفاصيل ==================
document.addEventListener("click", function(e){

    let card = e.target.closest(".phone");

    if(
        card &&
        !e.target.classList.contains("add-to-cart") &&
        !e.target.classList.contains("star")
    ){

        localStorage.setItem("selectedPhone", card.dataset.id);

        window.location.href = "details.html";
    }
});


// ================== إضافة للسلة ==================
document.addEventListener("click", function(e){

    if(e.target.classList.contains("add-to-cart")){

        e.stopPropagation();

        let card = e.target.closest(".phone");

        let product = {

            id: Number(card.dataset.id),

            name: card.querySelector("h4").innerText,

            price: Number(
                card.querySelector(".price")
                .innerText
                .replace(/[^\d]/g, "")
            ),

            img: card.querySelector("img").src,

            quantity: 1
        };

        let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        let existing =
            cart.find(item => item.id === product.id);

        if(existing){

            existing.quantity += 1;

        } else {

            cart.push(product);
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        updateCartCount();

        alert("تمت الإضافة 🛒");
    }
});


// ================== التقييم ==================
document.addEventListener("click", function(e){

    let star = e.target.closest(".star");

    if(star){

        e.stopPropagation();

        let card = star.closest(".phone");

        let id = card.dataset.id;

        let value = Number(star.dataset.value);

        let ratings =
            JSON.parse(localStorage.getItem("ratings")) || {};

        // لو ضغط على نفس النجمة تاني يتم المسح
        if(ratings[id] === value){

            ratings[id] = 0;

        } else {

            ratings[id] = value;
        }

        localStorage.setItem(
            "ratings",
            JSON.stringify(ratings)
        );

        // تحديث النجوم
        let currentRating = ratings[id];

        card.querySelectorAll(".star").forEach(s => {

            let starValue = Number(s.dataset.value);

            if(starValue <= currentRating){

                s.classList.add("active");

            } else {

                s.classList.remove("active");
            }
        });
    }
});


// ================== العداد ==================
function updateCartCount(){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let total = cart.reduce((sum, item) => {

        return sum + (item.quantity || 1);

    }, 0);

    let counter =
        document.getElementById("cart-count");

    if(counter){

        counter.innerText = total;
    }
}

updateCartCount();

// ================== البحث ==================

function searchPhones() {

    let input =
        document.getElementById("phone-search")
        .value
        .toLowerCase();

    let phones =
        document.querySelectorAll(".phone");

    phones.forEach(phone => {

        let name =
            phone.querySelector("h4")
            .innerText
            .toLowerCase();

        if(name.includes(input)){

            phone.style.display = "block";

        } else {

            phone.style.display = "none";
        }
    });
}