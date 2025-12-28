const mongoose = require("mongoose");
const nodemailer = require("nodemailer");
require("dotenv").config();

const fileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    tag: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Post-save hook to send email
fileSchema.post("save", async function (doc) {
  try {
    console.log("DOC saved -> ", doc);

    // 1. Create Transporter (FIXED: createTransport instead of transporter)
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // 2. Send Email (FIXED: Using doc.email and hardcoded Subject/Body)
    let info = await transporter.sendMail({
      from: `"pie Backend" <${process.env.MAIL_USER}>`,
      to: doc.email, // Fetching email from the saved document
      subject: "New File Uploaded on Cloudinary",
      html: `<h2>Hello ${doc.name},</h2> 
             <p>Your file has been successfully uploaded to Cloudinary.</p>
             <p>View here: <a href="${doc.imageUrl}">${doc.imageUrl}</a></p>`,
    });

    console.log("INFO: ", info);
    console.log("Email sent successfully!");

  } catch (error) {
    console.error("Error occurred while sending mail:", error);
  }
});

const File = mongoose.model("File", fileSchema);
module.exports = File;

