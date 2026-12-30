/* =================================
   DAY 24: THE DOM
================================= */

console.log("DAY 24: DOM MANIPULATION");
console.log("-------------------------");


// 1. SELECTING HTML ELEMENTS

const heading = document.querySelector("#main-heading");
const intro = document.querySelector("#intro");
const image = document.querySelector("#profile-image");
const list = document.querySelector("#hobby-list");

console.log("HTML elements selected successfully!");


// 2. CHANGING TEXT CONTENT

heading.textContent = "Hello from JavaScript!";

intro.textContent =
    "JavaScript has successfully changed the content of this webpage.";

console.log("Heading and paragraph text changed.");


// 3. CHANGING STYLE DIRECTLY

heading.style.color = "teal";

console.log("Heading colour changed directly.");


// 4. USING CSS CLASSES

heading.classList.add("highlight");

console.log("Highlight class added to heading.");

// Remove highlight from paragraph if it has the class
intro.classList.remove("highlight");


// 5. CHANGING AN HTML ATTRIBUTE

image.setAttribute(
    "alt",
    "Profile image displayed on my DOM Playground"
);

const learnLink = document.querySelector("#learn-link");

learnLink.setAttribute(
    "href",
    "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"
);

learnLink.setAttribute("target", "_blank");
learnLink.setAttribute("rel", "noopener noreferrer");

console.log("Image and link attributes updated.");


// 6. CREATING NEW HTML ELEMENTS

const newHobby = document.createElement("li");

newHobby.textContent = "Web Development";

list.append(newHobby);

console.log("A new hobby was added to the list.");


// Add another item using a reusable function

function addHobby(hobbyName) {
    const item = document.createElement("li");

    item.textContent = hobbyName;

    list.append(item);
}

addHobby("Mobile App Development");

console.log("Another hobby was added.");


// 7. MOOD CHANGER

const moodButton = document.querySelector("#mood-button");

let happyMood = true;

moodButton.addEventListener("click", function () {

    document.body.classList.toggle("night-mode");

    if (happyMood) {
        heading.textContent = "Enjoy Your Night Mode!";
        happyMood = false;
    } else {
        heading.textContent = "Welcome Back to Light Mode!";
        happyMood = true;
    }

});

console.log("Mood changer is ready.");


// 8. TOGGLE HEADING HIGHLIGHT

const styleButton = document.querySelector("#style-button");

styleButton.addEventListener("click", function () {

    heading.classList.toggle("highlight");

});


// 9. ADD A NEW HOBBY WHEN BUTTON IS CLICKED

const addButton = document.querySelector("#add-button");

addButton.addEventListener("click", function () {

    addHobby("JavaScript Programming");

});


// 10. FINAL MESSAGE

console.log("-------------------------");
console.log("DAY 24 COMPLETED SUCCESSFULLY!");