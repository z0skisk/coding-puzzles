const fs = require('fs');
const input = fs.readFileSync('input-day5.txt', 'utf8');

let freshesID = input.split('\r\n\r\n')[0].split('\r\n');
let availableID = input.split('\r\n\r\n')[1].split('\r\n');

let result = 0;
// 1*
// for (let idStr of availableID){
//     const id = parseInt(idStr);
//     let matched = false;

//     for (let range of freshesID){
//         const [first, end] = range.split('-').map(Number);
//         if (id >= first && id <= end){
//             console.log(id + " in range " + first + "-" + end);
//             matched = true;
//             break;
//         }
//     }
//     if (matched)
//         result += 1;
//     else
//     console.log(id + " no");
// };

// sort
const ranges = freshesID.map(range => {
    const [start, end] = range.split('-').map(Number);
    return { start, end };
}).sort((a, b) => a.start - b.start);

// merge ranges if overlap
const mergedRanges = [];
let current = ranges[0];
for (let i = 1; i < ranges.length; i++) {
    const next = ranges[i];
    if (next.start <= current.end + 1) {
        current.end = Math.max(current.end, next.end);
    } else {
        mergedRanges.push(current);
        current = next;
    }
}
mergedRanges.push(current);

// count through every array
let totalIDs = 0;
for (let range of mergedRanges) {
    totalIDs += (range.end - range.start + 1);
}

console.log("Merged ranges:", mergedRanges);
console.log("result: " + totalIDs);