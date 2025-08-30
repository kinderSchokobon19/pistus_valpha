import express from "express";
import User from "../models/users.model.js";
import { sendVerificationEmail } from "../utility/mailer.js";
import bcrypt from "bcrypt";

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

router.post('/search-verified-email/:email', async (req, res) => {
    // TODO : verify, if needed, that this email exist among CS students
    const email = req.params.email;
    const user = await User.findOne({email : email, isVerified: true});
    if (!user) return res.status(200).json({ find: false });
    res.status(200).json({find: true, firstname: user.firstname, lastname: user.lastname }); // !! don't send the full user back for security reasons
})

router.post('/verify-email/get-code', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Hash the password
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

        // Create or update the user if already exists
        const user = await User.findOneAndUpdate(
          { email },
          { $set: newData },
          { upsert: true, new: true}
        );

        // Send email
        await sendVerificationEmail(email, code);

        res.status(201).json({ email: email });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
})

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

    res.status(200).json({ message: "Email verified successfully!", validCode: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;