
function getNumbers() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerHTML =
            "Please enter both numbers";
        return null;
    }

    return [num1, num2];
}

function addNumbers() {
    let numbers = getNumbers();
    if (numbers === null) return;

    document.getElementById("result").innerHTML =
        "Result: " + (numbers[0] + numbers[1]);
}

function subtractNumbers() {
    let numbers = getNumbers();
    if (numbers === null) return;

    document.getElementById("result").innerHTML =
        "Result: " + (numbers[0] - numbers[1]);
}

function multiplyNumbers() {
    let numbers = getNumbers();
    if (numbers === null) return;

    document.getElementById("result").innerHTML =
        "Result: " + (numbers[0] * numbers[1]);
}

function divideNumbers() {
    let numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero";
        return;
    }

    document.getElementById("result").innerHTML =
        "Result: " + (numbers[0] / numbers[1]);
}

document.getElementById("add").addEventListener("click", addNumbers);
document.getElementById("subtract").addEventListener("click", subtractNumbers);
document.getElementById("multiply").addEventListener("click", multiplyNumbers);
document.getElementById("divide").addEventListener("click", divideNumbers);
