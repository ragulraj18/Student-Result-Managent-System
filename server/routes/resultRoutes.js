const express = require('express');
const Result = require('../models/Result');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.use(authMiddleware);

// Get Student Result
router.get('/:rollNumber', async (req, res) => {
  try {
    const { rollNumber } = req.params;

    if (req.user.role === 'student' && req.user.rollNumber !== rollNumber) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const result = await Result.findOne({ rollNumber });
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
