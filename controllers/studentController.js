const Student = require("../models/Student");

exports.getStudentProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const profile = await Student.findOne({ userId }).populate(
      "userId",
      "name idNumber role"
    );

    if (!profile) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    res.json({ profile });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
