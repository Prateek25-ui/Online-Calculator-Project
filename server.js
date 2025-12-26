const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Serve all static files in frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// Route for homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Basic calculator API
app.post("/api/calculate", (req, res) => {
    const { num1, num2, operation } = req.body;
    let result;

    switch (operation) {
        case "add": result = num1 + num2; break;
        case "subtract": result = num1 - num2; break;
        case "multiply": result = num1 * num2; break;
        case "divide": result = num2 !== 0 ? num1 / num2 : "Error: Divide by 0"; break;
        default: result = "Invalid operation";
    }

    res.json({ result });
});

// Scientific calculator API
app.post("/api/scientific", (req, res) => {
    const { value, operation } = req.body;
    let result;

    switch (operation) {
        case "sqrt": result = Math.sqrt(value); break;
        case "square": result = value ** 2; break;
        case "cube": result = value ** 3; break;
        case "sin": result = Math.sin(value); break;
        case "cos": result = Math.cos(value); break;
        case "tan": result = Math.tan(value); break;
        default: result = "Invalid operation";
    }

    res.json({ result });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
