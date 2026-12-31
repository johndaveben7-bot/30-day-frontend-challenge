document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // CLICK COUNTER
    // =====================================

    const display = document.querySelector("#count-display");
    const addButton = document.querySelector("#add-button");
    const subtractButton = document.querySelector("#subtract-button");
    const resetButton = document.querySelector("#reset-button");

    let count = 0;

    function updateDisplay() {
        display.textContent = count;
    }

    function addOne() {
        count++;
        updateDisplay();
    }

    function subtractOne() {
        count--;
        updateDisplay();
    }

    function resetCount() {
        count = 0;
        updateDisplay();
    }

    addButton.addEventListener("click", addOne);
    subtractButton.addEventListener("click", subtractOne);
    resetButton.addEventListener("click", resetCount);


    // =====================================
    // LIVE NAME PREVIEW
    // =====================================

    const namePreview = document.querySelector("#name-preview");
    const greeting = document.querySelector("#greeting");

    namePreview.addEventListener("input", () => {
        const name = namePreview.value.trim();

        if (name === "") {
            greeting.textContent = "Your greeting will appear here.";
        } else {
            greeting.textContent = `Hello, ${name}!`;
        }
    });


    // =====================================
    // SIGN-UP FORM HANDLING
    // =====================================

    const form = document.querySelector("#signup-form");
    const message = document.querySelector("#message");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.elements["name"].value.trim();
        const email = form.elements["email"].value.trim();

        if (name === "" || !email.includes("@")) {
            message.textContent =
                "Please enter your name and a valid email.";

            message.className = "error";

        } else {
            message.textContent =
                `Thanks, ${name}! You are signed up.`;

            message.className = "success";

            form.reset();
        }
    });

});