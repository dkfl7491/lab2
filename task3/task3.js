const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let step = 0;
let N = 0;

console.log("Введите N:");

rl.on('line', (line) => {
    if (step === 0) {
        N = parseInt(line);
        console.log(`Введите ${N} чисел:`);
    } else {
        let x = parseInt(line);
        if (x >= 100 && x <= 999 && Math.floor(x / 100) === x % 10) {
            console.log("Yes");
        } else {
            console.log("No");
        }
        if (step === N) {
            rl.close();
        }
    }
    step++;
});