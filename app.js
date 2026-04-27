let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let newbtn = document.querySelector(".new-game");
let msg = document.querySelector("#msg");
let msgcontainer = document.querySelector("#msg-container");

let turnO = true;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "blue";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    })
});

const checkWinner = () => {
    let isWinner = false;
    for (let pattern of winPattern) {
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;

        if (val1 !== "" && val2 !== "" && val3 !== "") {
            if (val1 == val2 && val2 == val3) {
                showWinner(val1);
                isWinner = true;
                return;
            }
        }
    }
    let allFilled = true;
    boxes.forEach((box) => {
        if (box.innerText === "") {
            allFilled = false;
        }
    })

    if (allFilled && !isWinner) {
        showDraw();
    }
};

const showWinner = (winner) => {
    msg.innerText = `Winner is ${winner} `;
    disableBoxes();
}

const showDraw = () => {
    msg.innerText = "Game is Draw!";
    disableBoxes();
};

const disableBoxes = () => {
    for (box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (box of boxes) {
        box.disabled = false;
        box.innerText = "";
        msg.innerText = "";
    }
}

const reset = () => {
    turnO = true;
    enableBoxes();
}

newbtn.addEventListener("click", reset);
resetbtn.addEventListener("click", reset);