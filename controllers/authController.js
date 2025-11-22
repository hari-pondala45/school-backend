const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER API
exports.register = async (req, res) => {
  try {
    const { name, idNumber, password, role } = req.body;

    const exists = await User.findOne({ idNumber });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      idNumber,
      password: hashedPassword,
      role
    });

    res.json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        idNumber: user.idNumber,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN API
exports.login = async (req, res) => {
  try {
    const { idNumber, password } = req.body;

    const user = await User.findOne({ idNumber });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "MY_SECRET_KEY",
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login success",
      token,
      user: {
        id: user._id,
        name: user.name,
        idNumber: user.idNumber,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
