const { application } = require("express");
const mongoose = require("mongoose");
 
const admissionSchema = new mongoose.Schema( {
    application: {
        type: String,
        required: true,
        unique: true
    },
    studentName: {
        type: String,
        required: true
    },
    parentName: {
        type: String,
        required: true
    },
    dob: {
        type: Date,
        required: true
    },
    contactNumber: {
        type: String,
        required: true
         
    },
    email: {
        type: String,
        required: true
    },
    grade: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending","Approved","Rejected"],
        default: "Pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Admission",admissionSchema);