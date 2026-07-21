function placeOrder() {

    let container = document.querySelector(".checkout-container");

    let inputs = container.querySelectorAll("input");
    let select = container.querySelector("select");

    // ===== 1- التحقق من الفاضي =====
    for (let input of inputs) {
        if (input.value.trim() === "") {
            alert("❌ لازم تملأ كل البيانات");
            return;
        }
    }

    if (select && select.value === "") {
        alert("❌ لازم تختار طريقة الدفع");
        return;
    }

    // ===== 2- جلب البيانات =====
    let name = document.querySelector("#name").value.trim();
    let phone = document.querySelector("#phone").value.trim();

    // ===== 3- التحقق من الاسم =====
    if (name.length < 3) {
        alert("❌ الاسم لازم يكون 3 حروف على الأقل");
        return;
    }

    // ===== 4- التحقق من رقم الموبايل =====
    let phoneRegex = /^01[0-2,5][0-9]{8}$/;

    if (!phoneRegex.test(phone)) {
        alert("❌ رقم الموبايل غير صحيح");
        return;
    }

    // ===== 5- التحقق من السلة =====
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("🛒 السلة فاضية");
        return;
    }

    // ===== 6- نجاح الطلب =====
    localStorage.removeItem("cart");

    alert("🎉 تم تأكيد الطلب بنجاح");

    window.location.href = "index.html";
}