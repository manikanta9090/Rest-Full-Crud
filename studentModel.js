const mongoose = require("mongoose");

// Schema
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    branch: { type: String, required: true },
    rollNo: { type: Number, unique: true }
});

// Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;