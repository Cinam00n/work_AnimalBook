// 햄버거 메뉴 
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("open");
});


// 사진 갤러리
const bigPhoto = document.querySelector("#bigPhoto");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
        bigPhoto.src = thumb.src;
    });
});


/* 고라니 이스터에그 */

const deerIcon = document.querySelector("#deerIcon");
const catIcon = document.querySelector("#catIcon");
const shadowAnimal = document.querySelector("#shadowAnimal");
const animalMessage = document.querySelector("#animalMessage");
const examMessage = document.querySelector("#examMessage");

// 고라니 아이콘 클릭 횟수
let count = 0;

// 임용고시 응시 횟수
let n = 0;

if (deerIcon) {

    deerIcon.addEventListener("click", () => {
        count = count + 1;

        if (count >= 3) {

            n = n + 1;

            shadowAnimal.src = "images/shadow-deer.png";
            shadowAnimal.style.display = "inline";

            animalMessage.textContent = "임고라니!";
            examMessage.textContent = "임고 " + n + "번만에 합격";

            if (n > 1) {
                catIcon.style.display = "inline";
            }
        }
    });


    catIcon.addEventListener("click", () => {

        n = n - 1;

        shadowAnimal.src = "images/shadow-cat.png";

        animalMessage.textContent = "임고양이!";
        examMessage.textContent = "임고 " + n + "번만에 합격";

        if (n === 1) {
            catIcon.style.display = "none";
        }
    });
}
