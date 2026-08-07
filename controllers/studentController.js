const studentsData = require("../data/data");
const { validationResult } = require("express-validator");

const getAllStudents = (req, res, next) => {
    try {
        res.status(200).json(studentsData);
    } catch (err) {
        next(err);
    }
};

const getStudentByID = (req, res, next) => {
    try {
        const id = req.params.id;
        const std = studentsData.find((e) => e.id == id);

        if (!std) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json(std);
    } catch (err) {
        next(err);
    }
};

const createNewStudent = (req, res, next) => {
    try {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            return res.status(400).json({ errors: result.array() });
        }

        const { name, age, course, email, enrolledYear } = req.body;

        const existingStudent = studentsData.find((s) => s.email === email);
        if (existingStudent) {
            return res.status(409).json({ error: "A student with this email already exists" });
        }

        const newStudent = {
            id: studentsData.length > 0
                ? studentsData[studentsData.length - 1].id + 1
                : 1,
            name,
            age,
            course,
            email,
            enrolledYear,
        };

        studentsData.push(newStudent);
        res.status(201).json(newStudent);
    } catch (err) {
        next(err);
    }
};

const updateStudent = (req, res, next) => {
    try {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            return res.status(400).json({ errors: result.array() });
        }

        const id = req.params.id;
        const index = studentsData.findIndex((s) => s.id == id);

        if (index === -1) {
            return res.status(404).json({ error: "Student not found" });
        }

        const { name, age, course, email, enrolledYear } = req.body;

        studentsData[index] = {
            ...studentsData[index],
            ...(name && { name }),
            ...(age && { age }),
            ...(course && { course }),
            ...(email && { email }),
            ...(enrolledYear && { enrolledYear }),
        };

        res.status(200).json(studentsData[index]);
    } catch (err) {
        next(err);
    }
};

const deleteStudents = (req, res, next) => {
    try {
        const id = req.params.id;
        const index = studentsData.findIndex((s) => s.id == id);

        if (index === -1) {
            return res.status(404).json({ error: "Student not found" });
        }

        const deletedStudent = studentsData.splice(index, 1);

        res.status(200).json({
            message: "Student deleted successfully",
            remaining: studentsData,
            deleted: deletedStudent[0]
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { getAllStudents, getStudentByID, createNewStudent, updateStudent, deleteStudents };