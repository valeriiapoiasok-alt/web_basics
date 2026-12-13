(function () {

    const card = document.getElementById("my-card");
    const title = document.getElementById("card-title");
    const text = document.getElementById("card-text");

    let clickCount = 0;

    card.addEventListener("click", function(){
        card.classList.toggle("active");
        clickCount++;
        title.textContent = "Ти клікнув " + clickCount + "раз";

        if (card.classList.contains("active")){
            text.textContent = "Активно. Тиць ще раз, щоб вимкнути";
            } else {
                text.textContent = "Не активно. Тиць, щоб активувати"
            }
    });

})();