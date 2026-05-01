
const express = require("express");
const app = express();

app.use(express.json()); // middleware

// In-memory data
let students = [
  { id: 1, name: "Aman", course: "MERN", age: 21 },
  { id: 2, name: "Riya", course: "Data Science", age: 22 },
  { id: 3, name: "Karan", course: "DevOps", age: 23 },
  { id: 4, name: "Sneha", course: "UI/UX", age: 20 }
];

// GET all students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET single student
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// CREATE student
app.post("/students", (req, res) => {
  const { name, course, age } = req.body;
  const newStudent = {
    id: students.length + 1,
    name,
    course,
    age
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// UPDATE student
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });

  const { name, course, age } = req.body;
  student.name = name || student.name;
  student.course = course || student.course;
  student.age = age || student.age;

  res.json(student);
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ message: "Student not found" });

  const deleted = students.splice(index, 1);
  res.json({ message: "Student deleted", deleted });
});

app.listen(3000, () => console.log("Server running on port 3000"));