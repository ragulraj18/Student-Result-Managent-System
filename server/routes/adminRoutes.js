const express = require('express');
const Result = require('../models/Result');
const Student = require('../models/Student');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const router = express.Router();

router.use(authMiddleware);
router.use(adminMiddleware);

// Publish Result
router.post('/publish-result', async (req, res) => {
  try {
    const { rollNumber, subjects } = req.body;

    const student = await Student.findOne({ rollNumber });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const totalMarks = subjects.reduce((sum, sub) => sum + sub.marks, 0);
    const maxMarks = subjects.reduce((sum, sub) => sum + sub.maxMarks, 0);
    const percentage = (totalMarks / maxMarks) * 100;
    const status = percentage >= 40 ? 'Pass' : 'Fail';

    const existingResult = await Result.findOne({ rollNumber });
    if (existingResult) {
      existingResult.subjects = subjects;
      existingResult.totalMarks = totalMarks;
      existingResult.percentage = percentage;
      existingResult.status = status;
      await existingResult.save();
      return res.json({ message: 'Result updated successfully', result: existingResult });
    }

    const result = new Result({
      rollNumber,
      studentName: student.name,
      subjects,
      totalMarks,
      percentage,
      status
    });

    await result.save();
    res.status(201).json({ message: 'Result published successfully', result });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get All Students
router.get('/students', async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get All Results
router.get('/results', async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
