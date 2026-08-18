const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

const INITIAL_HEADING = "Welcome to the Event Page!";
const INITIAL_BACKGROUND = "#f4f4f9";
const colors = ["#e2f0d9", "#d9e1f2", "#fce4d6", "#fff2cc", "#e1d5e7"];

console.log("Script loaded successfully. All elements selected.");

function handleGreetingClick() {
    const name = nameInput.value.trim();
    
    if (name !== "") {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Greeting displayed for ${name}.`;
        console.log(`[Event Triggered] Greeting button clicked. Name: ${name}`);
    } else {
        messageArea.textContent = "Please enter your name first!";
        console.warn("[Event Warning] Greeting button clicked with empty input.");
    }
}

function handleBackgroundClick() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    messageArea.textContent = `Background color changed to ${randomColor}.`;
    console.log(`[Event Triggered] Background button clicked. New color: ${randomColor}`);
}

function handleResetClick() {
    mainHeading.textContent = INITIAL_HEADING;
    nameInput.value = "";
    document.body.style.backgroundColor = INITIAL_BACKGROUND;
    messageArea.textContent = "";
    console.log("[Event Triggered] Reset button clicked. Page state restored.");
}

function handleInputChange(event) {
    const currentText = event.target.value;
    if (currentText.trim() !== "") {
        messageArea.textContent = `You are typing: ${currentText}`;
    } else {
        messageArea.textContent = "";
    }
    console.log(`[Input Event] Current text input value: "${currentText}"`);
}

function handleButtonMouseover(event) {
    const buttonId = event.target.id;
    console.log(`The mouse is over the ${buttonId}.`);
}

greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);
nameInput.addEventListener("input", handleInputChange);
greetingButton.addEventListener("mouseover", handleButtonMouseover);
backgroundButton.addEventListener("mouseover", handleButtonMouseover);
resetButton.addEventListener("mouseover", handleButtonMouseover);