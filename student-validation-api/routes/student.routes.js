const express = require("express");
const router = express.Router();
const validateStudent = require("../validations/student.validation");
const studentController = require("../controllers/student.controller");

router.get("/", studentController.getStudents);
router.post("/create", validateStudent, studentController.createStudent);
router.get("/getById/:id", studentController.getStudentById);
router.put("/updateStud/:id", studentController.updateStudent);
router.delete("/deleteStud/:id", studentController.deleteStudent);

module.exports = router;