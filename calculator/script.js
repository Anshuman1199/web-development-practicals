function calculate(operator) {

    // Get values from input boxes
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    // Check whether inputs are empty
    if (num1 === "" || num2 === "") {
        document.getElementById("result").innerHTML =
            "Please enter both numbers.";
        return;
    }

    // Convert input values into numbers
    num1 = Number(num1);
    num2 = Number(num2);

    let result;

    // Perform calculation
    if (operator === "+") {
        result = num1 + num2;
    }
    else if (operator === "-") {
        result = num1 - num2;
    }
    else if (operator === "*") {
        result = num1 * num2;
    }
    else if (operator === "/") {

        if (num2 === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero.";
            return;
        }

        result = num1 / num2;
    }

    // Display result on webpage
    document.getElementById("result").innerHTML =
        "Result: " + result;
}
