const input = document.getElementById("input");
const submitBtn = document.getElementById("submit-btn");
const newGameBtn = document.getElementById("new-game-btn");
const guessRemain = document.getElementById("guess-remain");
const containerId = document.getElementById("container-id");
let number = Math.floor(Math.random() * 100) + 1;

let count = 1;
const max_guess = 11;
let temp = true;
const div = document.createElement("div");
div.classList.add("result");
submitBtn.addEventListener('click', () => {
    if(!temp) return;

    let inputNumber = Number(input.value);
      if(number === inputNumber) {
            div.innerHTML = `You got it in ${count} guesses! The number was ${number}.`;
            containerId.append(div);
            temp = false;
        }
        if(count === 11) {
            temp = false;
            div.innerHTML = `Game Over! The number was ${number}`;
            submitBtn.style.display = "none"
            containerId.append(div);
        }
        else if ((inputNumber < number) && (count < max_guess)){
            div.innerHTML = `${inputNumber} is too low!`;
            containerId.append(div);
            count += 1;
        }
        else if ((inputNumber > number) && (count < max_guess)){
            div.innerHTML = `${inputNumber} is too high!`;
            containerId.append(div);
            count += 1;
        }
        guessRemain.innerText = `You have guesses ${11-count}remaining.`
        input.value = ""
})

newGameBtn.addEventListener('click', () => {
    submitBtn.style.display = "block"
    div.innerHTML = ""
    containerId.append(div);
    count = 1;
    temp = true;
    guessRemain.innerText = `You have guesses ${11-count} remaining.`;
    number = Math.floor(Math.random() * 100) + 1;
    input.value = "";
})