// Basic Calculator
document.getElementById("calculate").addEventListener("click", async () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const operation = document.getElementById("operation").value;

    if (isNaN(num1) || isNaN(num2)) {
        alert("Please enter valid numbers");
        return;
    }

    const response = await fetch("http://localhost:3000/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ num1, num2, operation })
    });

    const data = await response.json();
    document.getElementById("basic-result").textContent = data.result;
});

// Scientific Calculator
document.getElementById("sci-calculate").addEventListener("click", async () => {
    const value = parseFloat(document.getElementById("sciValue").value);
    const operation = document.getElementById("sciOperation").value;

    if (isNaN(value)) {
        alert("Please enter a valid value");
        return;
    }

    const response = await fetch("http://localhost:3000/api/scientific", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value, operation })
    });

    const data = await response.json();
    document.getElementById("sci-result").textContent = data.result;
});
