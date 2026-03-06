const express =require("express");
const router = express.Router();
const Admission = require("../models/Admission");
const { v4: uuidv4 } = require("uuid");


router.post("/", async (req , res) => {
    try {
       const {
        studentName,
        parentName,
        dob,
        contactNumber,
        email,
        grade,
        address
       } = req.body;
       if (!studentName || !parentName || !dob || !contactNumber || !email || !grade || !address) {
        return res.status(400).json({ message: "All fields are required" });
       }
       const newAdmission = new Admission({
application: "APP-" + uuidv4().slice(0,8),
studentName,
parentName,
dob,
contactNumber,


       })
    }
}  )