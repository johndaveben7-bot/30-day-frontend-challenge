// ===================================
// DAY 22: LOOPS AND ARRAYS
// ===================================

console.log("DAY 22: LOOPS AND ARRAYS");
console.log("-------------------------");


// 1. CREATING AN ARRAY

console.log("1. MY HOBBIES");

const hobbies = [
    "Reading",
    "Football",
    "Coding",
    "Music",
    "Travelling"
];

console.log("My hobbies:", hobbies);


// 2. ACCESSING ARRAY ITEMS

console.log("2. ACCESSING ARRAY ITEMS");

console.log("First hobby:", hobbies[0]);

console.log("Number of hobbies:", hobbies.length);

console.log("Last hobby:", hobbies[hobbies.length - 1]);


// 3. MODIFYING AN ARRAY

console.log("3. MODIFYING MY ARRAY");

// Add a new hobby
hobbies.push("Photography");

console.log("After push:", hobbies);

// Remove the last hobby
hobbies.pop();

console.log("After pop:", hobbies);

// Change an item using its index
hobbies[1] = "Basketball";

console.log("After changing an item:", hobbies);


// 4. FOR LOOP: NUMBERS 1 TO 10

console.log("4. NUMBERS FROM 1 TO 10");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 5. TIMES TABLE

console.log("5. TIMES TABLE OF 7");

const tableNumber = 7;

for (let i = 1; i <= 12; i++) {
    console.log(
        tableNumber + " x " + i + " = " + (tableNumber * i)
    );
}


// 6. FOR...OF LOOP: DISPLAY EVERY HOBBY

console.log("6. MY HOBBIES USING FOR...OF");

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}


// 7. WHILE LOOP: COUNTDOWN

console.log("7. COUNTDOWN");

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");


// 8. ADDING NUMBERS IN AN ARRAY

console.log("8. ADDING NUMBERS");

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const number of numbers) {
    total += number;
}

console.log("Numbers:", numbers);
console.log("Total:", total);


// 9. COMPLETION MESSAGE

console.log("-------------------------");
console.log("DAY 22 COMPLETED SUCCESSFULLY!");