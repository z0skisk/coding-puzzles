const fs = require('fs');
const input = fs.readFileSync('input-day4.txt', 'utf8');
const lines = input.split('\n');


lines.forEach(line => {
    console.log(line);
});

// directions to scan around a point
direction = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1]
]

let result = 0;
let newMap = [];

// 1 start
// function scanPaperAround(lines) {
//     for (let y = 0; y < lines.length; y++) {
//         newMap.push([]);
//         for (let x = 0; x < lines[y].length; x++) {
//             if (lines[y][x] === '@') {
//                 let countPaperAround = 0;
//                 direction.forEach(dir => {
//                     let X = x + dir[0];
//                     let Y = y + dir[1];

//                     // check if the point is out of bounds
//                     if (Y < 0 || Y >= lines.length || X < 0 || X >= lines[Y].length) {
//                         return;
//                     }

//                     if (lines[Y][X] === '@') {
//                         countPaperAround++;
//                     }
//                 });
//                 if (countPaperAround < 4) {
//                     newMap[y].push('x');
//                     result++;
//                 }
//                 else {
//                     newMap[y].push('@');
//                 }
//             } else {
//                 newMap[y].push('.');
//             }
//         }
//     }
// }

// scanPaperAround(lines);
// console.log("newMap:");
// console.log(newMap.map(row => row.join('')).join('\n'));
// console.log("result: ", result);


// 2 start
function scanPaperAroundAndRemove(lines) {
    newMap = [];
    console.log("--------------------------------");
    console.log("newMap:");
    console.log(newMap.map(row => row.join('')).join('\n'));
    let countPaperRemoveThisRound = 0;
    for (let y = 0; y < lines.length; y++) {
        newMap.push([]);
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === '@') {
                let countPaperAround = 0;
                direction.forEach(dir => {
                    let X = x + dir[0];
                    let Y = y + dir[1];

                    // check if the point is out of bounds
                    if (Y < 0 || Y >= lines.length || X < 0 || X >= lines[Y].length) {
                        return;
                    }

                    if (lines[Y][X] === '@') {
                        countPaperAround++;
                    }
                });
                if (countPaperAround < 4) {
                    newMap[y].push('.');
                    countPaperRemoveThisRound++;
                    result++;
                }
                else {
                    newMap[y].push('@');
                }
            } else {
                newMap[y].push('.');
            }
        }
    }
    console.log("newMap after this round:");
    console.log(newMap.map(row => row.join('')).join('\n'));
    console.log("countPaperRemoveThisRound: ", countPaperRemoveThisRound);
    if (countPaperRemoveThisRound > 0) {
        scanPaperAroundAndRemove(newMap);
    }
}

scanPaperAroundAndRemove(lines);
console.log("newMap:");
console.log(newMap.map(row => row.join('')).join('\n'));
console.log("result: ", result);