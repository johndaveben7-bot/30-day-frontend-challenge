// DAY 21 - OPERATORS AND CONDITIONS

// ======================================
// 1. ARITHMETIC OPERATORS
// ======================================

console.log("===== ARITHMETIC OPERATORS =====");

let number = 10;

console.log("Starting number:", number);

// Addition shortcut
number += 5;
console.log("After += 5:", number);

// Subtraction shortcut
number -= 3;
console.log("After -= 3:", number);

// Multiplication shortcut
number *= 2;
console.log("After *= 2:", number);

// Division shortcut
number /= 4;
console.log("After /= 4:", number);

// Increment operator
number++;
console.log("After ++:", number);

// Decrement operator
number--;
console.log("After --:", number);


// ======================================
// 2. COMPARISON OPERATORS
// ======================================

console.log("===== COMPARISON OPERATORS =====");

const firstNumber = 20;
const secondNumber = 10;

console.log("Greater than:", firstNumber > secondNumber);
console.log("Less than:", firstNumber < secondNumber);
console.log("Greater than or equal:", firstNumber >= 20);
console.log("Less than or equal:", secondNumber <= 10);
console.log("Strict equality:", firstNumber === secondNumber);
console.log("Not equal:", firstNumber !== secondNumber);


// ======================================
// 3. VOTING ELIGIBILITY CHECKER
// ======================================

console.log("===== VOTING CHECKER =====");

const ageInput = prompt("Voting Checker: Enter your age:");

if (ageInput === null || ageInput.trim() === "") {
    console.log("Please enter your age.");
} else {
    const age = Number(ageInput);

    if (!Number.isFinite(age) || age < 0) {
        console.log("Please enter a valid age.");
    } else if (age >= 18) {
        console.log("You meet the age requirement to vote.");
    } else {
        console.log("You do not yet meet the age requirement to vote.");
    }
}


// ======================================
// 4. STUDENT GRADE PROGRAM
// ======================================

console.log("===== GRADE PROGRAM =====");

const scoreInput = prompt("Grade Checker: Enter your score (0-100):");

if (scoreInput === null || scoreInput.trim() === "") {
    console.log("No score entered.");
} else {
    const score = Number(scoreInput);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        console.log("Please enter a valid score between 0 and 100.");
    } else if (score >= 70) {
        console.log("Your grade is A. Excellent work!");
    } else if (score >= 60) {
        console.log("Your grade is B. Very good!");
    } else if (score >= 50) {
        console.log("Your grade is C. Good effort!");
    } else if (score >= 45) {
        console.log("Your grade is D. Keep practising!");
    } else {
        console.log("Your grade is F. More practice is needed.");
    }
}


// ======================================
// 5. LOGICAL AND (&&) LOGIN CHECK
// ======================================

console.log("===== LOGIN CHECK =====");

const username = prompt("Login Practice: Enter username:");
const password = prompt("Login Practice: Enter password:");

// These are practice credentials, not a real login system.
const correctUsername = "David";
const correctPassword = "12345";

if (username === null || password === null) {
    console.log("Login cancelled.");
} else if (
    username.trim() === correctUsername &&
    password === correctPassword
) {
    console.log("Login successful!");
} else {
    console.log("Incorrect username or password.");
}


// ======================================
// 6. LOGICAL OR (||) WEEKEND CHECKER
// ======================================

console.log("===== WEEKEND CHECKER =====");

const day = prompt("Enter a day of the week:");

if (day === null || day.trim() === "") {
    console.log("Please enter a day.");
} else if (
    day.trim().toLowerCase() === "saturday" ||
    day.trim().toLowerCase() === "sunday"
) {
    console.log("It's the weekend!");
} else {
    console.log("It's a weekday.");
}


// ======================================
// 7. LOGICAL NOT (!) OPERATOR
// ======================================

console.log("===== LOGICAL NOT =====");

const isRaining = true;

console.log("Is it raining?", isRaining);
console.log("Is it NOT raining?", !isRaining);


// ======================================
// 8. FINAL MESSAGE
// ======================================

console.log("Day 21 JavaScript practice completed!");