const express = require("express");
const { getAllStudents, getStudentByID, createNewStudent, updateStudent, deleteStudents ,  } = require("../controllers/studentController");
const validateData = require("../middlewares/studendValadation");
const router = express.Router();


router.get("/" , getAllStudents);

router.get("/:id" , getStudentByID);

router.post("/createStudent" , validateData, createNewStudent);

router.put("/:id" , updateStudent);

router.delete("/:id" , deleteStudents)



module.exports = router;