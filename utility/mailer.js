import nodemailer from "nodemailer";

// This import to add a lot of time, please change it if you have an idea, but be carrefull with sensitive data that are in the .env
import dotenv from "dotenv";
dotenv.config();


const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim(),
    port: process.env.SMTP_PORT?.trim(),
    secure: true,
    auth: {
      user: process.env.SMTP_USER?.trim(),
      pass: process.env.SMTP_PASS?.trim(),
    },
});

export const sendVerificationEmail = async (target, code) => {
  await transporter.sendMail({
    from: `"Pistus App - WACS" <${process.env.EMAIL_USER}>`,
    to: target,
    subject: "Verification Email",
    text: `Ton code de vérification est: ${code}.`, // Attention, vous ne devez recevoir qu'un unique mail de ce type à chaque fois que vous tenter de vérifier votre mail. Si Ce n'est pas le cas, quelqu'un essaye surement d'usurper votre identitée. Veuillez patienter et réessayer plus tard.
  });
};