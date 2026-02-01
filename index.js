import express from "express";

const app = express();
app.use(express.json());

app.get("/ping", (req, res) => {
  res.send("pong");
});

app.post("/evaluate", async (req, res) => {
  const password = req.body.password;

  if (!password) {
    return res.json({
      score: 0,
      strength: "weak",
      reason: "No password provided"
    });
  }

  const strong = password.length >= 8;

  res.json({
    score: strong ? 80 : 30,
    strength: strong ? "strong" : "weak",
    reason: strong
      ? "Password length is acceptable"
      : "Password is too short"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
