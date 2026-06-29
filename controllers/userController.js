const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getDB } = require("../config/db");

async function registerUser(req, res) {
  const { name, email, password } = req.body;

  const existingUser = await getDB().collection("users").findOne({ email });

  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const result = await getDB().collection("users").insertOne({
    name,
    email,
    passwordHash,
    role: "admin",
    created_at: new Date()
  });

  res.status(201).json({
    message: "User registered",
    id: result.insertedId
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await getDB().collection("users").findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });
}

async function getProfile(req, res) {
  res.json({
    message: "Protected profile route accessed",
    user: req.user
  });
}

module.exports = {
  registerUser,
  loginUser,
  getProfile
};