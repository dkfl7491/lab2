const readline = require('readline');

function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

function minDistanceToPrime(n) {
    if (isPrime(n)) return 0;
    let dist = 1;
    while (true) {
        if (n - dist >= 2 && isPrime(n - dist)) return dist;
        if (isPrime(n + dist)) return dist;
        dist++;
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter N: ', (answer) => {
    console.log(`Result: ${minDistanceToPrime(parseInt(answer))}`);
    rl.close();
});