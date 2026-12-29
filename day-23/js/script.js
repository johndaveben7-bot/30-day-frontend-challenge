/* =====================================
   DAY 23: JAVASCRIPT FUNCTIONS
===================================== */

console.log("DAY 23: JAVASCRIPT FUNCTIONS");
console.log("--------------------------------");


// 1. GREETING FUNCTION

console.log("1. GREETING FUNCTION");

function greet(name) {
    return `Hello, ${name}! Welcome to JavaScript.`;
}

// Calling the function
console.log(greet("David"));
console.log(greet("Isaac"));


// 2. FUNCTION WITH TWO PARAMETERS

console.log("2. ADDITION FUNCTION");

function add(a, b) {
    return a + b;
}

const additionResult = add(20, 30);

console.log("Addition result:", additionResult);


// 3. DISCOUNT CALCULATOR

console.log("3. DISCOUNT CALCULATOR");

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const originalPrice = 5000;
const discountPercent = 10;

const finalPrice = calculateDiscount(
    originalPrice,
    discountPercent
);

console.log("Original price:", originalPrice);
console.log("Discount:", discountPercent + "%");
console.log("Final price:", finalPrice);


// 4. CHECKING ADULT ELIGIBILITY

console.log("4. ADULT CHECKER");

function isAdult(age) {
    return age >= 18;
}

const personAge = 17;

if (isAdult(personAge)) {
    console.log("This person meets the adult age requirement.");
} else {
    console.log("This person does not meet the adult age requirement.");
}


// 5. ARROW FUNCTION

console.log("5. ARROW FUNCTION");

const multiply = (a, b) => a * b;

console.log("Multiplication result:", multiply(5, 6));


// 6. DEFAULT PARAMETER

console.log("6. DEFAULT PARAMETER");

function welcome(name = "friend") {
    return `Welcome, ${name}!`;
}

console.log(welcome("David"));
console.log(welcome());


// 7. FUNCTION SCOPE

console.log("7. FUNCTION SCOPE");

function showMessage() {
    const secretMessage = "I am inside the function.";

    console.log(secretMessage);
}

showMessage();

// A variable declared inside a function
// cannot normally be accessed outside it.

// The next line is intentionally commented out.
// Remove the // briefly to see the ReferenceError.
// Keep it commented for your final screenshot.

// console.log(secretMessage);


// 8. COMPLETION MESSAGE

console.log("--------------------------------");
console.log("DAY 23 COMPLETED SUCCESSFULLY!");