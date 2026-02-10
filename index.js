require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: "akhil1598.be23@chitkara.edu.in"
  });
});


app.post("/bfhl", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        is_success: false,
        message: "Invalid JSON body"
      });
    }

    const keys = Object.keys(req.body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Only one key allowed"
      });
    }

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci": {
        const n = req.body.fibonacci;
        if (typeof n !== "number" || n < 1) {
          return res.status(400).json({
            is_success: false,
            message: "fibonacci must be a positive number"
          });
        }

        const fib = [0, 1];
        for (let i = 2; i < n; i++) {
          fib.push(fib[i - 1] + fib[i - 2]);
        }
        data = fib.slice(0, n);
        break;
      }

      case "prime": {
        const arr = req.body.prime;
        if (!Array.isArray(arr)) {
          return res.status(400).json({
            is_success: false,
            message: "prime must be an array"
          });
        }

        const isPrime = (n) => {
          if (n <= 1) return false;
          for (let i = 2; i * i <= n; i++) {
            if (n % i === 0) return false;
          }
          return true;
        };

        data = arr.filter(isPrime);
        break;
      }

      case "lcm": {
        const arr = req.body.lcm;
        if (!Array.isArray(arr)) {
          return res.status(400).json({
            is_success: false,
            message: "lcm must be an array"
          });
        }

        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcm = (a, b) => (a * b) / gcd(a, b);

        data = arr.reduce((a, b) => lcm(a, b));
        break;
      }

      case "hcf": {
        const arr = req.body.hcf;
        if (!Array.isArray(arr)) {
          return res.status(400).json({
            is_success: false,
            message: "hcf must be an array"
          });
        }

        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        data = arr.reduce((a, b) => gcd(a, b));
        break;
      }

      case "AI": {
        const question = req.body.AI;
        if (typeof question !== "string") {
          return res.status(400).json({
            is_success: false,
            message: "AI must be a string"
          });
        }

        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            contents: [{ parts: [{ text: question }] }]
          }
        );

        data =
          response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "No response";

        break;
      }

      default:
        return res.status(400).json({
          is_success: false,
          message: "Invalid key"
        });
    }

    return res.json({
      is_success: true,
      official_email: "akhil1598.be23@chitkara.edu.in",
      data
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      is_success: false,
      message: "Internal server error"
    });
  }
});


const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
