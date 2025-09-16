import express from "express";
import User from "../models/users.model.js";
import { sendEmailVerificationEmail, sendPasswordResetEmail } from "../utility/mailer.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import crypto from 'crypto';

const router = express.Router();

router.get('/', async (req, res) => {
    res.send('The custom routes for specific tasks.')
});

// TODO: security : 
// 1 - Rate limits for brute force, Lib : express-rate-limit, slow-down.
// 2 - SQL injections
// 3 - veify input format with strong regex
// 
// Use POST when receiving user info
//
// Handle all the error that come in a catch !! (with a global middleware for example)
//
// Verify all the route accessibility !!!

// Searching for an existing email (yes it's a dangerous route for enumeration attacks)
router.post('/search-verified-email/', async (req, res) => {
    // TODO : verify, if needed, that this email exist among CS students

    const { email } = req.body;
    const user = await User.findOne({email : email, isVerified: true});
    if (!user) return res.json({ find: false });
    res.json({find: true, firstname: user.firstname, lastname: user.lastname }); // !! don't send the full user back for security reasons
})

// Getting the code for email verification
router.post('/verify-email/get-code', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (user && user.isVerified) return res.status(400).json({ message: "User already verified" });

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Generate code
        const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
        const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes expiry

        const newData = {
          password: hashedPassword,
          verificationCode: code,
          verificationExpires: expires,
        }

        // Create or update (if already exists and is not verified) the user
        await User.findOneAndUpdate(
          { email },
          { $set: newData },
          { upsert: true, runValidators: true}
        );

        // Send email
        await sendEmailVerificationEmail(email, code);

        res.status(201).json({ email: email });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
})

// Testing code for email verification
router.post("/verify-email/test-code", async (req, res) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "Invalid email" });

    if (user.isVerified)
        return res.status(400).json({ message: "User already verified" });

    if ( user.verificationCode !== code || !user.verificationExpires || user.verificationExpires < new Date()) {
      return res.status(400).json({ message: "Invalid or expired code" });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationExpires = undefined;
    await user.save();

    res.json({ message: "Email verified successfully!", validCode: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Trying to login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Compare passwords
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Create JWT token
    const token = jwt.sign({ email: email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    // Successful login
    res.json({ session: { token: token, user: {email: email, admin: user.admin, staff: user.staff} }});

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Servor error" });
  }
});

// Request password reset
router.post("/request-reset", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // Generate token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = Date.now() + 360000; // 6 min

    // Hash the token to save it into the database
    const saltRounds = 10;
    const hashedToken = await bcrypt.hash(token, saltRounds);

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = expires;
    await user.save();

    // Send email
    await sendPasswordResetEmail(email, token);

    res.json({ message: "Password reset email sent", email: email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Trying to reset the password
router.post("/reset-password", async (req, res) => {

  try {
    const { email, token, password } = req.body;

    const user = await User.findOne({
      email,
      resetPasswordExpires: { $gt: Date.now() }, // token not expired
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    // Compare hashed token
    const isValid = await bcrypt.compare(token, user.resetPasswordToken);

    if (!isValid) return res.status(400).json({ message: "Invalid or expired token" });

    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({ message: "Password successfully reset", email: email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/delete-account', async (req, res) => {
  //TODO
});

export default router;