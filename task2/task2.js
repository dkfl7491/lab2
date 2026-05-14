const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let step = 0;
let N, V;

rl.question('Введите N (количество планет): ', (answer1) => {
    N = parseInt(answer1);
    rl.question('Введите V (ёмкость бака): ', (answer2) => {
        V = parseInt(answer2);
        rl.question(`Введите ${N-1} расстояний R: `, (answer3) => {
            let R = answer3.trim().split(' ').map(Number);
            let fuel = V, refuels = 0;
            
            for (let d of R) {
                if (d > V) { console.log("θ"); rl.close(); return; }
                if (fuel < d) { refuels++; fuel = V; }
                fuel -= d;
            }
            console.log(refuels);
            rl.close();
        });
    });
});