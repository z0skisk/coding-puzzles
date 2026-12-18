const fs = require('fs');
const input = fs.readFileSync('input-day9.txt', 'utf8').trim();

const lines = input.split(/\r?\n/).map(line => line.split(',').map(Number));

console.log(lines);

// 1 star
// the idea for this is the biggest (y1-y2)(x1-x2)

// brute-forte first, i don't think we need sort here
let result = 0;
for (let i = 0; i < lines.length; i++){
    for (let y = 0; y < lines.length;y++){
        if (i==y)
            continue;
        let firstEdge = Math.abs(lines[i][0]-lines[y][0]-1);
        let secondEdge = Math.abs(lines[i][1]-lines[y][1]-1);
        let tempResult = firstEdge * secondEdge;
        console.log("First edge: "+firstEdge+". Second edge: "+ secondEdge);
        if (tempResult>result)
            result = tempResult;
    }
}

console.log(result);