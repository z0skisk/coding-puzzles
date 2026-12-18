const fs = require('fs');
const input = fs.readFileSync('input-day2.txt', 'utf8');

const lines = input.split(',');

for (const line of lines) {
    const [start, end] = line.split('-');
    console.log(start, end);
}

function splitNumberIfLengthIsOdd(num) {
    num = num.toString();
    const first = num.slice(0, (num.length / 2) );
    const second = num.slice((num.length / 2) );
    return [parseInt(first), parseInt(second)];
}

// console.log(splitNumberIfLengthIsOdd("1234567890"));

let result = 0;

// 1*
// function loopThroughValidNumbers(start, end) {
//     let lengthOfloop = start.length;
//     while (lengthOfloop <= end.length) {
//         if (lengthOfloop % 2 !== 0) lengthOfloop++;
//         const halfLength = (lengthOfloop / 2) - 1;
//         for (let i = 10**halfLength; i < 10**(halfLength + 1); i++) {
//             let couple = parseInt(i.toString() + i.toString());
//             if (couple > end) break;
//             console.log("couple: ", couple);
//             if (couple >= start && couple <= end) {
//                console.log("=> valid couple: ", couple);
//                 result += couple;
//             }
//         }
//         lengthOfloop++;
//     }
// }

// 2* - Check if a number is made of a repeating pattern (at least 2 times)
function isRepeatingPattern(num) {
    const str = num.toString();
    const len = str.length;

    // Try all possible pattern lengths (1 to len/2)
    for (let patternLen = 1; patternLen <= len / 2; patternLen++) {
        if (len % patternLen === 0) {
            const pattern = str.slice(0, patternLen);
            const repeatCount = len / patternLen;
            if (repeatCount >= 2 && pattern.repeat(repeatCount) === str) {
                return true; // Found a repeating pattern
            }
        }
    }
    return false;
}

function loopThroughValidNumbers(start, end) {
    start = parseInt(start);
    end = parseInt(end);

    for (let num = start; num <= end; num++) {
        if (isRepeatingPattern(num)) {
            console.log("=> invalid ID: ", num);
            result += num;
        }
    }
}

// loopThroughValidNumbers("11", "34");
// console.log("result: ", result);


for (const line of lines) {
    //console.log(line);
    console.error("--------------------------------");
    const [start, end] = line.split('-');
    console.log("start: ", start, "end: ", end);
    loopThroughValidNumbers(start, end);
}

console.log("result: ", result);