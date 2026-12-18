const fs = require('fs');
const input = fs.readFileSync('input-day6.txt', 'utf8').trim();

const lines = input.split(/\r?\n/);

let operations = lines.pop().trim().split(/\s+/); // s+ for many spaces lol
let operands = [...Array(lines[0].trim().split(/\s+/).length)].map(() => []);

for (let line of lines) {
    const nums = line.trim().split(/\s+/).map(Number);
    nums.forEach((value, index) => operands[index].push(value));
}

console.log(operands);
console.log(operations);

let result = 0;

operations.forEach((operation,index) => {
    let perResultOfColumn = 0;
    if (operation === '+'){
        perResultOfColumn = operands[index].reduce((a,b)=>a+b,0);
    }
    if (operation === "*"){
        perResultOfColumn = operands[index].reduce((a,b)=>a*b,1);
    }
    console.log(perResultOfColumn);
    result+=perResultOfColumn;
});

console.log(result);