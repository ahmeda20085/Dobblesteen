const NUMBER_OF_DICE = 8;

function rollDice() {
    let worpen = [];

    for (let i = 0; i < NUMBER_OF_DICE; i++) {
        let worp = Math.floor(Math.random() * 6) + 1;
        worpen.push(worp);
    }

    console.log(worpen);


    let count = {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
    };

    for (let worp of worpen) {
        count[worp]++;
    }

    console.table(count);
    let cellen = document.getElementsByClassName("count");


    for (let worp in count) {
        cellen[worp - 1].innerHTML = count[worp];

    }
}

let element = document.getElementById("Gooi");
element.addEventListener("click", rollDice);

