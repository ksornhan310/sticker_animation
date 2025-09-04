let width = 526;
let height = 526;
let row = 4;
let column = 4;

let xPos = 0;
let yPos = 0;
let step = 16;

for(let i = 0; i < step; i++) {
    console.log(
        `${(100 / step) * i}%{
            background-position: -${(width / column) * xPos}px -${(height / row) * yPos}px;
        }`
    )
    xPos++;
    if((i + 1) % column === 0) {
        xPos = 0;
        yPos++;
    }
}
console.log(`100%{
        background-position: 0 0;
    }`)