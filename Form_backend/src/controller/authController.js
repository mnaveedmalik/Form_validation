const User = require('../model/User.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SIGNUP: Naya user register karne ke liye
exports.signup = async (req, res) => {
    console.log("Coming here");

    try {
        const { username, password } = req.body;

        // 1. Check if user exists
        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(400).json({ message: "User already exists!" });

        // 2. Hash Password (Database mein real password nahi jayega)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Save User
        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// LOGIN: User verify karke token dene ke liye
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // 1. Find User
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: "User not found!" });

        // 2. Compare Password (Hashed vs Plain)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials!" });

        // 3. Create Token (Authorization ke liye)
        const token = jwt.sign({ id: user._id }, "MY_SECRET_KEY", { expiresIn: "1h" });

        res.status(200).json({
            message: "Login Successful",
            token: token // Ye token frontend use karega
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};