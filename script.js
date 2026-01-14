// Select elements
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

const buttons = {
    add: document.getElementById("btn-add"),
    subtract: document.getElementById("btn-subtract"),
    multiply: document.getElementById("btn-multiply"),
    divide: document.getElementById("btn-divide"),
    modulo: document.getElementById("btn-modulo"),
    clear: document.getElementById("btn-clear")
};

// Helper: Get and Validate values
function performOperation(operation) {
    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);

    // Validation: Check if inputs are empty or not numbers
    if (isNaN(a) || isNaN(b)) {
        result.value = "Enter both numbers!";
        return;
    }

    let calculation = 0;

    switch (operation) {
        case 'add': calculation = a + b; break;
        case 'sub': calculation = a - b; break;
        case 'mul': calculation = a * b; break;
        case 'div': 
            calculation = (b === 0) ? "Cannot divide by 0" : a / b; 
            break;
        case 'mod': 
            calculation = (b === 0) ? "Cannot modulo by 0" : a % b; 
            break;
    }

    // Format long decimals
    if (typeof calculation === 'number') {
        result.value = Number.isInteger(calculation) ? calculation : calculation.toFixed(4);
    } else {
        result.value = calculation;
    }
}

// Event Listeners
buttons.add.addEventListener("click", () => performOperation('add'));
buttons.subtract.addEventListener("click", () => performOperation('sub'));
buttons.multiply.addEventListener("click", () => performOperation('mul'));
buttons.divide.addEventListener("click", () => performOperation('div'));
buttons.modulo.addEventListener("click", () => performOperation('mod'));

buttons.clear.addEventListener("click", () => {
    num1.value = "";
    num2.value = "";
    result.value = "";
});