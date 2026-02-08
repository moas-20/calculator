const display = document.getElementById("display");
const keys = document.querySelector(".keys");
const result = document.querySelector("#equal")

let fNum = '';
let sNum = '';
let op = '';

function add(x,y){
    return x + y;
}

function sub(x,y){
    return x - y;
}

function mult(x,y){
    return x * y;
}

function divide(x,y){
    return x / y;
}

function operate(x,op,y){
    switch (op) {
        case "+":
            return add(x,y);
        case "-":
            return sub(x,y);
        case "*":
            return mult(x,y);
        case "/":
            if(y === 0){
                return 'ERROR'
            }
            return divide(x,y)
    
        default:
            return NaN;
    }
}

function mapNumbers(event){
    // clear button clear the display and make all variables empty 
    if(event.target.matches(".clear")){
        display.value = '';
        fNum = '';
        sNum = '';
        op = '';
    }
    // Map the first number
    if(event.target.matches(".number")  && !event.target.matches(".clear") && op === ''){
        display.value += event.target.textContent;
        fNum += event.target.textContent;   
    }
    if(event.target.matches(".op") && op === ''){
        op = event.target.textContent;
        display.value += event.target.textContent;
    } 
    // Map te second number 
    if(event.target.matches(".number") && op !== ''){
        sNum += event.target.textContent;
        display.value += event.target.textContent;
    }
    //mae sure that calculator runs only tow numbers and oprator
    if(op !== '' && event.target.matches(".op") && fNum !== '' && sNum !== ''){
        display.value = operate(Number(fNum),op,Number(sNum));
        let newOp = event.target.textContent;
        op = newOp;
        fNum = Number(display.value);
        display.value += event.target.textContent;
        sNum = '';
    }
    
}

//  update the screen wit the result 
result.addEventListener("click",(event) =>{
    // call the operator function and update the screen with the result
    display.value = operate(Number(fNum),op,Number(sNum));
    fNum = Number(display.value);
    op = ''
    sNum = ''
})

// Map & add listener to all keys
keys.addEventListener("click",mapNumbers)





