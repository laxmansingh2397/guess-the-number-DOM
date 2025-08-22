const input = document.getElementById("input");
const submitBtn = document.getElementById("submit-btn");
const newGameBtn = document.getElementById("new-game-btn");
const guessRemain = document.getElementById("guess-remain");
const containerId = document.getElementById("container-id");
// const innerContainer = document.getElementById("inner-container");
const number = Math.floor(Math.random() * 100) + 1;
console.log(number);

let count = 1;
const max_guess = 11;
let temp = true;
submitBtn.addEventListener('click', () => {
    if(!temp) return;
    const div = document.createElement("div");
    div.classList.add("result");

    let inputNumber = Number(input.value);
      if(number === inputNumber) {
            div.innerHTML = `You got it in ${count} guesses! The number was ${number}.`;
            containerId.append(div);
            temp = false;
        }
        if(count === 11) {
            temp = false;
            div.innerHTML = `Game Over! The number was ${number}`;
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
})