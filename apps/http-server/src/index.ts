import express from "express";

const app = express();

app.get("/signup", (req, res) => {
  res.send("Signup Page");
});

app.get("/signin", (req, res) => {
  res.send("Signin Page");
});

app.get("/chat", (req, res) => {
  res.send("chat Page");
});

app.listen(3001);
