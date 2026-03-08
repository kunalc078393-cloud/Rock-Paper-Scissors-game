let rock = document.getElementById("rock");
let scissor = document.getElementById("scissor");
let paper = document.getElementById("paper");

rock.addEventListener("click", () => turn("rock"));
scissor.addEventListener("click", () => turn("scissor"));
paper.addEventListener("click", () => turn("paper"));

function turn(userChoice) {
    let choices = ["rock", "scissor", "paper"];
    let compChoice = choices[Math.floor(Math.random() * 3)];
    let result = document.querySelector("#result");
    let computer = document.querySelector("#computer");


    computer.src = `../picture/${compChoice}.png`;


    if (userChoice == compChoice) {
        result.textContent = "It's draw! ";
    }
    else if ((userChoice == "rock" && compChoice == "scissor") || (userChoice == "scissor" && compChoice == "paper") || (userChoice == "paper" && compChoice == "rock")) {
        result.textContent = "you won 🏆";
    }
    else {
        result.textContent = "you lost 😖";
    }


    transformComputer();
    



}

function transformComputer() {
    let comp = document.querySelector(".comp");
    comp.classList.add("transition","duration-300","bg-red-800","scale-110");
    setTimeout(function() {
        comp.classList.remove("bg-red-800","scale-110");
    }, 1000);


}
