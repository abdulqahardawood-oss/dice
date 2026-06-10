const rollBtn = document.getElementById("rollBtn");
const diceImage = document.getElementById("diceImage");
const resultText = document.querySelector(".result");

rollBtn.addEventListener("click", function () {

    const randomNumber = Math.floor(Math.random() * 6) + 1;

 
    diceImage.src = "/dice/img/ww" + randomNumber + ".jpeg";


    resultText.textContent = "You got the value: " + randomNumber;

});