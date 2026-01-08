
const express = require("express");
const fs = require("fs");
const path = require("path");
const session = require("express-session");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));
app.use(session({
  secret: "salajane_voti",
  resave: false,
  saveUninitialized: false
}));

const DATA_FILE = path.join(__dirname, "data.json");

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// AUTH
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const data = readData();
  const user = data.users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Vale kasutaja või parool" });
  req.session.user = { id: user.id, role: user.role };
  res.json({ success: true });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

app.get("/api/me", (req, res) => {
  res.json(req.session.user || null);
});

// PROTECTED
app.get("/api/teachers", (req, res) => {
  if (!req.session.user) return res.status(401).end();
  res.json(readData().teachers);
});

app.post("/api/rate", (req, res) => {
  if (!req.session.user) return res.status(401).end();
  const { teacherId, rating, comment } = req.body;
  const data = readData();
  const teacher = data.teachers.find(t => t.id === teacherId);
  teacher.ratings.push({ rating, comment });
  writeData(data);
  res.json({ success: true });
});

app.listen(PORT, () => console.log("http://localhost:" + PORT));
