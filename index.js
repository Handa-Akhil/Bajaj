app.use(express.json());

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
    official_email: process.env.OFFICIAL_EMAIL
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);
    if (keys.length !== 1) throw "Only one key allowed";

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci": {
        const n = body.fibonacci;
        let fib = [0,1];
        for(let i=2;i<n;i++) fib.push(fib[i-1]+fib[i-2]);
        data = fib.slice(0,n);
        break;
      }

      case "prime": {
        const isPrime = n => n>1 && [...Array(n).keys()].slice(2).every(i=>n%i);
        data = body.prime.filter(isPrime);
        break;
      }

      case "lcm": {
        const gcd=(a,b)=>b?gcd(b,a%b):a;
        const lcm=(a,b)=>a*b/gcd(a,b);
        data = body.lcm.reduce((a,b)=>lcm(a,b));
        break;
      }

      case "hcf": {
        const gcd=(a,b)=>b?gcd(b,a%b):a;
        data = body.hcf.reduce((a,b)=>gcd(a,b));
        break;
      }

      case "AI": {
        const q = body.AI;
        const r = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
          { contents:[{parts:[{text:q}]}] }
        );
        data = r.data.candidates[0].content.parts[0].text.split(" ")[0];
        break;
      }

      default: throw "Invalid key";
    }

    res.json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data
    });

  } catch (e) {
    res.status(400).json({ is_success:false, message:e.toString() });
  }
});

app.listen(process.env.PORT||3002,()=>console.log("Server running"));
