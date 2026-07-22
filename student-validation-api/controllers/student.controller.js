const Student = require("../models/student.model");

// GET All Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json({ success: true, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// GET Student by ID
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ success: false, message: "Student Not Found" });
        res.status(200).json({ success: true, data: student });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// POST Create Student
exports.createStudent = async (req, res) => {
    try {
        const newStudent = await Student.create(req.body);
        res.status(201).json({ success: true, message: "Student Created", data: newStudent });
    } catch (error) {
        res.status(400).json({ success: false, message: "Validation Failed", error: error.message });
    }
};

// PUT Update Student
exports.updateStudent = async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedStudent) return res.status(404).json({ success: false, message: "Student Not Found" });
        res.status(200).json({ success: true, message: "Student Updated", data: updatedStudent });
    } catch (error) {
        res.status(400).json({ success: false, message: "Update Failed" });
    }
};

// DELETE Student
exports.deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) return res.status(404).json({ success: false, message: "Student Not Found" });
        res.status(200).json({ success: true, message: "Student Deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
