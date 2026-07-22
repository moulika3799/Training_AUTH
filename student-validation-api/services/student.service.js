const Student = require("../models/student.model");

// Create Student
exports.createStudent = async (data) => {
  const student = new Student(data);
  await student.save();
  return student;
};

// Get All Students
exports.getStudents = async () => {
  return await Student.find();
};

// Get Student by ID
exports.getStudentById = async (id) => {
  return await Student.findById(id);
};

// Update Student
exports.updateStudent = async (id, data) => {
  return await Student.findByIdAndUpdate(id, data, { new: true });
};

// Delete Student
exports.deleteStudent = async (id) => {
  return await Student.findByIdAndDelete(id);
};
