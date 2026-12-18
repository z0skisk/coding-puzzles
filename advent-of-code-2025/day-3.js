const fs = require('fs');
const input = fs.readFileSync('input-day3.txt', 'utf8');

const lines = input.split('\n');

lines.forEach(line => {
    console.log(line);
});

//1* - count 2 biggest number (not reordered) of each line
// function countTwoBiggestNumbers(line) {
//     console.log("line: ", line);
//     let tempNumbers = [0,0];
//     const numbers = line.trim().split``.map(Number); // lol must be trimmed to remove zero cause it will return 0 if empty
//     // const sortedNumbers = numbers.sort((a, b) => b - a);
//     // console.log("biggest numbers: ", sortedNumbers[0], sortedNumbers[1]);
//     // return sortedNumbers[0] + sortedNumbers[1];

//     for (const number of numbers) {
//         let oldNumber = tempNumbers[0]*10 + tempNumbers[1];
//         if (tempNumbers[0] >= tempNumbers[1]) {
//             let newNumber = tempNumbers[0]*10 + number;
//             if (newNumber >= oldNumber) {
//                 tempNumbers[1] = number;
//             }
//         } else {
//             let newNumber = tempNumbers[1]*10 + number;
//             if (newNumber > oldNumber) {
//                 tempNumbers[0] = tempNumbers[1];
//                 tempNumbers[1] = number;
//             }
//         }
//         console.log("Number:", number, "tempNumbers: ", tempNumbers);
//     }
//     console.log("tempNumbers: ", tempNumbers);
//     return tempNumbers[0]*10 + tempNumbers[1];
// }

//2* change direction to do this, that is big different
function countTwelveBiggestNumbers(line) {
    const numbers = line.trim().split``.map(Number);
    let tempNumbers = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    let howManyNumbersNeedToBeCounted = 12;
    let indexRemaining = 0;

    console.log("--------------------------------");
    console.log("numbers: ", numbers.join``);

    for (let i = 0; i < 12; i++) {
        let endIndex = numbers.length - (howManyNumbersNeedToBeCounted - i);
        let maxDigit = -1;
        let maxDigitIndex = indexRemaining;


        for (let j = indexRemaining; j <= endIndex; j++) {
            if (numbers[j] > maxDigit) {
                maxDigit = numbers[j];
                maxDigitIndex = j;
            }
        }
        tempNumbers[i] = maxDigit;
        indexRemaining = maxDigitIndex + 1;
        console.log("maxDigit: ", maxDigit, "maxDigitIndex: ", maxDigitIndex);
        console.log("Remaining numbers: ", numbers.slice(indexRemaining, line.length).join``);
    }

    console.log("tempNumbers: ", tempNumbers.join``);
    return BigInt(tempNumbers.join``);
}

let result = 0n;

for (const line of lines) {
    result += countTwelveBiggestNumbers(line);
}

console.log("Total:", result.toString());