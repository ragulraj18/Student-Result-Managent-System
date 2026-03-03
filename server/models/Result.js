const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  rollNumber: { type: String, required: true },
  studentName: { type: String, required: true },
  subjects: [{
    name: { type: String, required: true },
    marks: { type: Number, required: true },
    maxMarks: { type: Number, default: 100 }
  }],
  totalMarks: { type: Number, required: true },
  percentage: { type: Number, required: true },
  status: { type: String, enum: ['Pass', 'Fail'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
