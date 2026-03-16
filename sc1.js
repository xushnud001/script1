let num1 = 10;
let num2 = 5;

function add(a,b){
    return a + b;
}

function subtract(a,b){
    return a - b;
}

function multiply(a,b){
    return a * b;
}

function divide(a,b){
    if(b === 0){
        return "0 ga bo'lib bo'lmaydi";
    }
    return a / b;
}

console.log(add(num1,num2));
console.log(subtract(num1,num2));
console.log(multiply(num1,num2));
console.log(divide(num1,num2));