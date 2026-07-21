let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cart-items");

let payBtn = document.getElementById("pay-btn");

function displayCart() {

    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML =
            "<p style='text-align:center;'>السلة فاضية 🛒</p>";

        if (payBtn)
            payBtn.style.display = "none";

        return;
    }

    if (payBtn)
        payBtn.style.display = "block";

    let total = 0;

    cart.forEach((item, index) => {

        // ====== تنظيف السعر ======
        let priceNumber = Number(item.price);

        if (isNaN(priceNumber)) {
            priceNumber = 0;
        }

        // ====== الكمية ======
        let quantity = item.quantity || 1;

        // ====== إجمالي المنتج ======
        let itemTotal = priceNumber * quantity;

        // ====== الإجمالي النهائي ======
        total += itemTotal;

        container.innerHTML += `

            <div class="cart-item">

                <img src="${item.img}" width="80">

                <div>

                    <h3>${item.name}</h3>

                    <p>
                        السعر:
                        ${priceNumber} جنيه
                    </p>

                    <p class="quantity">
                        العدد:
                        ${quantity}
                    </p>

                    <p class="item-total">
                        الإجمالي:
                        ${itemTotal} جنيه
                    </p>

                </div>

                <button class="delete-btn"
                        onclick="removeItem(${index})">

                        حذف ❌

                </button>

            </div>
        `;
    });

    // ====== السعر الكلي ======
    container.innerHTML += `

        <div class="total-box">

            💰 الإجمالي الكلي:
            ${total} جنيه

        </div>
    `;
}


// ================== حذف ==================
function removeItem(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity -= 1;

    } else {

        cart.splice(index, 1);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

displayCart();