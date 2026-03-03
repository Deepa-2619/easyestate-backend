const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = []; // temporary memory storage

// ✅ Home Route (Optional)
app.get("/", (req, res) => {
  res.send("EasyEstate Auth Backend Running 🚀");
});


// ================= REGISTER API =================
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  const userExists = users.find(user => user.email === email);

  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Create new user
  const newUser = { name, email, password };
  users.push(newUser);

  res.json({ message: "Registration successful" });
});


// ================= LOGIN API =================
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({ message: "Login successful", user });
});


// ================= START SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});