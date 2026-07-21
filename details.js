let phones = JSON.parse(localStorage.getItem("phones")) || [];
let selectedId = localStorage.getItem("selectedPhone");

let phone = phones.find(p => p.id == selectedId);

let details = document.getElementById("details");

if(phone){
    details.innerHTML = `
        <div class="details-card">
            <img src="${phone.img}">
            <h1>${phone.name}</h1>
            <p>${phone.desc}</p>
            <p class="price">${phone.price} جنيه</p>

            <button class="back-btn" onclick="goBack()">
                ⬅ الرجوع
            </button>
        </div>
    `;
}

// زر الرجوع
function goBack(){
    history.back();
}