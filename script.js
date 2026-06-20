const calculatorTitle = document.querySelector("h1");
const buttons = document.querySelectorAll("button");
const resetButton = document.getElementById("resetButton");

function getNumberValue(number) {
    // calculatorTitle.textContent = number;

    if (isWaiting) {
        calculatorTitle.textContent = number;
        isWaiting = false;
    }
    else {
        const displayValue = calculatorTitle.textContent;
        calculatorTitle.textContent =
            displayValue === "0" ? number : displayValue + number;
    }
}


function addDecimal() {
    if (!calculatorTitle.textContent.includes(".")) {
        calculatorTitle.textContent = `${calculatorTitle.textContent}.`;
    }
}
let initialValue = 0;
let oparatorValue = "";
let isWaiting = false;


function useOparator(oparator) {
    const currencyValue = Number(calculatorTitle.textContent);

    if (oparatorValue && isWaiting) {
        oparatorValue = oparator;
        return;
    }

    if (!initialValue) {
        initialValue = currencyValue;
    }
    else {
    const calculation = calc[oparatorValue](initialValue,currencyValue);
    calculatorTitle.textContent = calculation;
    initialValue=calculation;
    }
    isWaiting = true;
    oparatorValue = oparator;
}


buttons.forEach((button) => {
    if (button.classList.length === 0) {
        button.addEventListener("click", () => getNumberValue(button.value));
    }
    else if (button.classList.contains("oparator")) {
        button.addEventListener("click", () => useOparator(button.value));
    }
    else if (button.classList.contains("decimal")) {
        button.addEventListener("click", () => addDecimal());
    }
})

const calc = {
 "/": (firstNumber,secondNumber) => firstNumber/secondNumber,
 "*": (firstNumber,secondNumber) => firstNumber*secondNumber,
 "+": (firstNumber,secondNumber) => firstNumber+secondNumber,
 "-": (firstNumber,secondNumber) => firstNumber-secondNumber,
 "=": (firstNumber,secondNumber) => secondNumber
}


function resetAll() {
    calculatorTitle.textContent = "0";
    initialValue = 0;
    oparatorValue = "";
    isWaiting = false;
}


resetButton.addEventListener("click", resetAll);
