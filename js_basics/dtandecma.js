// alert(3+3) - it is a browser depended method doesnt work on node js enviornment 

let score="33"

console.log(typeof(score)); //string

let value=Number(score)

console.log(typeof(value)); //number type 

// "33" - 33
// "33abc" - NaN
// null/false - 0
// true - 1 

let cond=1

let booleancond=Boolean(cond)
console.log(booleancond); // 0 and null - false else all true 
//""-false "name"-true 


