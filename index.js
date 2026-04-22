
let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let isturnX = true;
let buttonCount = 0;
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
let resultBox = document.querySelector('.result-box');


const resetgame = () => {
    isturnX = true;
    enableGame();
    resultBox.textContent = '';
    buttonCount = 0;
}

const enableGame = () => {
    for(box of boxes){
        box.disabled = false
        box.textContent = '';
    }
}
const disableGame = () => {
    for(box of boxes){
        box.disabled = true;
    }
}



for( let box of boxes) {
    box.addEventListener('click', fillfunction = () => {

        buttonCount += 1;

        if (isturnX) {
            isturnX = false;
            box.textContent = 'X';
            box.style.color = '#22D3EE'; // Styles only the clicked box
        } else{
            isturnX = true;
            box.textContent = 'O';
            box.style.color = '#F43F5E'; // Styles only the clicked box
        } 
        box.disabled = true;

        for(let patterns of winPatterns) {
            
            let pos1 = boxes[patterns[0]].textContent;
            let pos2 = boxes[patterns[1]].textContent;
            let pos3 = boxes[patterns[2]].textContent;
            if(pos1 !== "" && pos2 === pos3 && pos1 === pos3){
                document.querySelector('.result-box').textContent = `${pos1} is the winner.`;
                disableGame();
            }
        }
        if(buttonCount === 9){
                document.querySelector('.result-box').textContent = `Draw`;
                disableGame();
        }
    })

    resetBtn.addEventListener('click', resetgame);

}