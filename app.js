const express = require("express");
const mongoose = require("mongoose");
const Student = require("./studentModel");

const app = express();
app.use(express.json());

// ✅ Connect MongoDB
mongoose.connect("mongodb+srv://juttumanikanta52:TrkLsHSgqa!6xcw@dt.eexll2a.mongodb.net/?retryWrites=true&w=majority&appName=dt")
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

/**
 * CREATE Student
 */
app.post("/students", async(req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({ message: "Student created", student });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/**
 * READ All Students
 */
app.get("/students", async(req, res) => {
    const students = await Student.find();
    res.json(students);
});

/**
 * READ Student by ID
 */
app.get("/students/:id", async(req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ error: "Student not found" });
        res.json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/**
 * UPDATE Student by ID
 */
app.put("/students/:id", async(req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );
        if (!student) return res.status(404).json({ error: "Student not found" });
        res.json({ message: "Student updated", student });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/**
 * DELETE Student by ID
 */
app.delete("/students/:id", async(req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ error: "Student not found" });
        res.json({ message: "Student deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));