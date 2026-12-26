// DAY 20 - INTRODUCTION TO JAVASCRIPT

// 1. Display a welcome message in the browser console.
console.log("Hello, JavaScript!");
console.log("Welcome to Day 20 of my Frontend Challenge.");

// 2. Store personal learning information using const.
const name = "David John";
const learning = "Software Development";
const isStudent = true;

// 3. Store a number using let because its value will change.
let completedTasks = 0;

// 4. Display the variables in the console.
console.log("My name is:", name);
console.log("I am learning:", learning);
console.log("Am I a student?", isStudent);
console.log("Completed tasks:", completedTasks);

// 5. Check the data types using typeof.
console.log("Name data type:", typeof name);
console.log("Learning data type:", typeof learning);
console.log("Student data type:", typeof isStudent);
console.log("Tasks data type:", typeof completedTasks);

// 6. Join text and variables using a template literal.
const message = `My name is ${name}, and I am learning ${learning}.`;

console.log(message);

// 7. Change the value of a let variable.
completedTasks = completedTasks + 1;

console.log("Updated completed tasks:", completedTasks);

// 8. Perform basic mathematical operations.
const firstNumber = 20;
const secondNumber = 6;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);

// 9. Display a final message.
console.log("Day 20 JavaScript practice completed!");