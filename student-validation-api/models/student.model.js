const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, "Name is required"] 
    },
    email: { 
        type: String, 
        required: [true, "Email is required"], 
        unique: true 
    },
    department: { 
        type: String, 
        required: [true, "Department is required"] 
    }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
