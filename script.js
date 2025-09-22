document.addEventListener("DOMContentLoaded", () => {
    let storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    let allUsers = [...maktab, ...storedUsers];

    function renderCards(filterCourse = null) {
        let cards = document.querySelector(".cardss");
        cards.innerHTML = "";

        allUsers.forEach(maktab => {
            if (!filterCourse || maktab.category.toLowerCase() === filterCourse.toLowerCase()) {
                let div = document.createElement("div");
                div.classList.add("cards");
                div.innerHTML = `
                    <div class="card-headers">
                        <img src="${maktab.image}" alt="">
                    </div>
                    <div class="card-footers">
                        <h1>${maktab.fullname}</h1>
                        <h3>${maktab.category}</h3>
                        <a href="singlepage.html?id=${maktab.id}" class="btn">More</a>
                    </div>
                `;
                cards.appendChild(div);
            }
        });
    }

    renderCards();

    document.getElementById("O'quvchilar").addEventListener("click", () => renderCards("Ученик"));
    document.getElementById("Ustozlar").addEventListener("click", () => renderCards("Учителя"));
    document.getElementById("Zavuchlar").addEventListener("click", () => renderCards("Завучи"));
    document.getElementById("Vipuskniklar").addEventListener("click", () => renderCards("Выпускник"));
    document.getElementById("top").addEventListener("click", () => renderCards()); 
});
